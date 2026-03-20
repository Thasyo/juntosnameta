import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { type DeleteGoalInputDto, DeleteGoalUseCase } from "../../../../../usecases/goal/DeleteGoal.usecase";

export type DeleteGoalResponseDto = {
    success: boolean,
    message: string
}

export class DeleteGoalRoute implements Route
{

    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly deleteGoalService: DeleteGoalUseCase
    ){}

    public static create(deleteGoalService: DeleteGoalUseCase): DeleteGoalRoute
    {
        return new DeleteGoalRoute(
            `/goals/:id`,
            HttpMethod.DELETE,
            deleteGoalService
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
                
                const { goalId } = request.body;

                if(!goalId)
                {
                    response.status(400).json({
                        success: false,
                        message: `Falha nas informações no momento de deletar meta.`
                    });
                
                    return;
                }

                const input: DeleteGoalInputDto = { goalId };

                const output: DeleteGoalResponseDto = await this.deleteGoalService.execute(input);

                response.status(200).json({ data: output });

            } catch(error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao tentar deletar meta.`
                });
            }
        }    
    }
}

