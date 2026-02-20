import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import type { CreateUserInputDto, CreateUserUseCase } from "../../../../../usecases/user/CreateUser.usecase";
import type { User } from "../../../../../domain/user/entity/user.entity";

export type CreateUserResponseDto = {
    user: User | null
}

export class CreateUserRoute implements Route {
    
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly createUserService: CreateUserUseCase
    ){}

    public static create(createUserService: CreateUserUseCase)
    {
        return new CreateUserRoute(
            `/users`,
            HttpMethod.POST,
            createUserService
        );
    }

    public getPath()
    {
        return this.path;
    }

    public getHttpMethod(): HttpMethod
    {
        return this.method;    
    }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try
            {
                const { name, email, password } = request.body;

                if(!name || !email || !password)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha nas informações do usuário."
                    });

                    return;
                }

                const input: CreateUserInputDto = {
                    name,
                    email,
                    password
                }

                const output: CreateUserResponseDto = await this.createUserService.execute(input);
                
                response.status(200).json({
                    success: true,
                    data: {
                        id: output.user?.getId(),
                        name: output.user?.getName(),
                        email: output.user?.getEmail()
                    }
                });
            
            } catch(error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao criar usuário.`
                });
            }
        }
    }
}
