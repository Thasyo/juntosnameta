import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { type FindGoalByIdInputDto, FindGoalByIdUseCase } from "../../../../../usecases/goal/FindGoalById.usecase";

export type FindGoalByIdResponseDto = {
    id: string,
    title: string,
    description: string,
    targetAmount: number,
    savedAmount: number,
    deadline: string,
    createdAt: string
    progress: number
}

export class FindGoalByIdRoute implements Route
{

    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly findGoalByIdService: FindGoalByIdUseCase
    ){}

    public static create(findGoalByIdService: FindGoalByIdUseCase): FindGoalByIdRoute   
    {
        return new FindGoalByIdRoute(
            `/goals/:id`,
            HttpMethod.GET,
            findGoalByIdService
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

                const { id } = request.params;

                if(!id)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha nas informações no momento de buscar meta."
                    });

                    return;
                }

                const data = Array.isArray(id) ? id[0] : id;
                const input: FindGoalByIdInputDto = { id: data as string };

                const output: FindGoalByIdResponseDto = await this.findGoalByIdService.execute(input);

                response.status(200).json({
                    success: true,
                    data: {
                        id: output.id,
                        title: output.title,
                        description: output.description,
                        targetAmount: output.targetAmount,
                        savedAmount: output.savedAmount,
                        deadline: output.deadline,
                        createdAt: output.createdAt,
                        progress: output.progress
                    }
                });

            } catch(error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao tentar buscar meta.`
                });
            }

        }    
    }
}