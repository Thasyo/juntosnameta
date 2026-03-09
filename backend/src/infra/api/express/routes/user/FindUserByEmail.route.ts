import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { FindUserByEmailUseCase, type FindUserByEmailInputDto } from "../../../../../usecases/user/FindUserByEmail.usecase";
import { User } from "../../../../../domain/user/entity/user.entity";

export type FindUserByEmailResponseDto = {
    user: User | null
}

export class FindUserByEmailRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly findByEmailService: FindUserByEmailUseCase
    ){}

    public static create(findByEmailService: FindUserByEmailUseCase)
    {
        return new FindUserByEmailRoute(
            `/users/email/:email`,
            HttpMethod.GET,
            findByEmailService
        );
    }

    getPath(): string {
        return this.path;    
    }

    getHttpMethod(): HttpMethod {
        return this.method;
    }

    getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try
            {
                const { email } = request.body;

                if(!email)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha no processo de busca do usuário por email."
                    });
                    
                    return;
                };

                const input: FindUserByEmailInputDto = { email };

                const output: FindUserByEmailResponseDto = await this.findByEmailService.execute(input);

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
                    message: error instanceof Error ? error.message : `Erro ao buscar usuário por email.`
                });
            }  
        }
    }
}