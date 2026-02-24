import type { Request, Response } from 'express';
import { HttpMethod, type Route } from "../route";
import { DeletUserInputDto, DeleteUserUseCase } from '../../../../../usecases/user/DeleteUser.usecase';

export type DeleteUserResponseDto = {
    isDeleted: boolean;
}

export class DeleteUserRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly deleteUserService: DeleteUserUseCase
    ){}

    public static create(deleteUserService: DeleteUserUseCase)
    {
        return new DeleteUserRoute(
            `/users/:id`,
            HttpMethod.DELETE,
            deleteUserService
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
        return async(request: Request, response: Response) =>
        {
            try
            {
                const { id } = await request.body;

                console.log(request.body);

                if(!id)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha no processo de deleção do usuário."
                    });
                    
                    return;
                };

                const input: DeletUserInputDto = { id };

                const output: DeleteUserResponseDto = await this.deleteUserService.execute(input);

                response.status(200).json({
                    success: true,
                    data: output
                });
            }catch(error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao deletar usuário.`
                });
            }
        }    
    }
}