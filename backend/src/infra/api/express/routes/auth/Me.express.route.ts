import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { FindUserByIdInputDto, FindUserByIdUseCase } from "../../../../../usecases/user/FindUserById.usecase";

export class MeRoute implements Route 
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly findByIdService: FindUserByIdUseCase
    ){}

    public static create(findByIdService: FindUserByIdUseCase): MeRoute 
    {
        return new MeRoute(
            `/auth/me`,
            HttpMethod.GET,
            findByIdService
        );
    }

    public getPath() {
        return this.path;
    }

    public getHttpMethod(): HttpMethod {
        return this.method;
    }

    public getHandler() {
        return async (request: Request, response: Response) => {
            try {
                const userId = (request as any).userId;

                if (!userId) {
                    response.status(401).json({
                        success: false,
                        message: "Usuário não autenticado."
                    });
                }

                const input: FindUserByIdInputDto = { id: userId };

                const output = await this.findByIdService.execute(input);

                response.status(200).json({
                    success: true,
                    user: {
                        id: output.user?.getId(),
                        name: output.user?.getName(),
                        email: output.user?.getEmail()
                    }
                });

            } catch (error) {
                response.status(401).json({
                    success: false,
                    message: "Sessão inválida ou expirada."
                });
            }
        };
    }
}