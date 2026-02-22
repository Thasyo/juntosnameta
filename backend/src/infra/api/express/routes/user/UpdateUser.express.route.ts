import type { Request, Response } from 'express';
import { HttpMethod, type Route } from "../route";
import { UpdateUserInputDto, UpdateUserUseCase } from '../../../../../usecases/user/UpdateUser.usecase';
import { User } from "../../../../../domain/user/entity/user.entity";

export type UpdateUserResponseDto = {
    user: User | null
}

export class UpdateUserRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly updateUserService: UpdateUserUseCase 
    ){}

    public static create(updateUserService: UpdateUserUseCase)
    {
        return new UpdateUserRoute(
            `/users/:id`,
            HttpMethod.PUT,
            updateUserService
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
                const { id, name, email, password, createdAt, updatedAt } = request.body;

                const user = User.with({
                    id: id,
                    name: name,
                    email: email,
                    hashedPassword: password,
                    createdAt: createdAt,
                    updateAt: updatedAt
                })

                if(!id || !name || !email || !password || !createdAt || !updatedAt)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha no processo de atualização do usuário."
                    });
                    
                    return;
                };

                const input: UpdateUserInputDto = { user };

                const output: UpdateUserResponseDto = await this.updateUserService.execute(input);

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
                    message: error instanceof Error ? error.message : `Erro ao atualizar usuário.`
                });
            }
        }    
    }
}