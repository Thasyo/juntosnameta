import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { type FindGoalsByUserIdInputDto, FindGoalsByUserIdUseCase } from "../../../../../usecases/goal/FindGoalsByUserId.usecase";

export type FindGoalsByUserIdResponseDto = {
    goals: {
        id: string,
        title: string,
        targetAmount: number,
        savedAmount: number,
        progress: number
    }[]
}

export class FindGoalsByUserIdRoute implements Route
{

    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly findGoalsByUserIdService: FindGoalsByUserIdUseCase
    ){}

    public static create(findGoalsByUserIdService: FindGoalsByUserIdUseCase): FindGoalsByUserIdRoute
    {
        return new FindGoalsByUserIdRoute(
            `/goals/user/:userId`,
            HttpMethod.GET,
            findGoalsByUserIdService
        );
    }

    public getPath(): string 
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

                const { userId } = request.params;

                if(!userId)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha nas informações no momento de buscar metas do usuário."
                    });

                    return;
                }

                const id = Array.isArray(userId) ? userId[0] : userId;
                const input: FindGoalsByUserIdInputDto = { userId: id as string };

                const output: FindGoalsByUserIdResponseDto = await this.findGoalsByUserIdService.execute(input);

                response.status(200).json({
                    success: true,
                    data: output
                });

            } catch(error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao tentar buscar metas do usuário.`
                });
            }

        }    
    }
}