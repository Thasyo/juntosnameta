import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { FindUserByIdUseCase, type FindUserByIdInputDto } from "../../../../../usecases/user/FindUserById.usecase";
import { User } from "../../../../../domain/user/entity/user.entity";

export type FindUserByIdResponseDto = {
    user: User | null
}

export class FindUserByIdRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly findByIdService: FindUserByIdUseCase
    ){}

    public static create(findByIdService: FindUserByIdUseCase)
    {
        return new FindUserByIdRoute(
            `/users/:id`,
            HttpMethod.GET,
            findByIdService
        );
    }

    getPath(): string {
        return this.path;
    }

    getHttpMethod(): HttpMethod {
        return this.method
    }

    getHandler()
    {
        return async (request: Request, response: Response)=>{
            try
            {
                const { id } = request.body;

                if(!id)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha no processo de busca do usuário por ID."
                    });
                    
                    return;
                };

                const input: FindUserByIdInputDto = { id };

                const output: FindUserByIdResponseDto = await this.findByIdService.execute(input);

                if(!output.user)
                {
                    response.status(404).json({
                        success: false,
                        message: "Usuário não encontrado!"
                    });
                    
                    return;
                }

                response.status(200).json({
                    success: true,
                    data: {
                        id: output.user?.getId(),
                        name: output.user?.getName(),
                        email: output.user?.getEmail(),
                        createdAt: output.user?.getcreatedAt(),
                        updatedAt: output.user?.getUpdateAt()
                    }
                });
            } catch(error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao buscar usuário por ID.`
                });
            }
        }    
    }
}