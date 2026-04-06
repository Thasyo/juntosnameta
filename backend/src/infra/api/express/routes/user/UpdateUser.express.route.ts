import type { Request, Response } from 'express';
import { HttpMethod, type Route } from "../route";
import { UpdateUserInputDto, UpdateUserUseCase } from '../../../../../usecases/user/UpdateUser.usecase';
import { User } from "../../../../../domain/user/entity/user.entity";

export type UpdateUserResponseDto = {
    success: boolean,
    data: User | null,
    message: string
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
                const authenticatedUserId = (request as any).userId;
                const targetUserId = request.params.id; 

                if (authenticatedUserId !== targetUserId) {
                    response.status(403).json({
                        success: false,
                        message: "Permissão de acesso negada, tente novamente."
                    });
                    return;
                }

                const { name, email } = request.body;

                const user = {
                    id: authenticatedUserId,
                    name: name,
                    email: email
                }

                if(!name || !email )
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
                    success: output.success,
                    data: {
                        id: output.data?.getId(),
                        name: output.data?.getName(),
                        email: output.data?.getEmail()
                    },
                    message: output.message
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