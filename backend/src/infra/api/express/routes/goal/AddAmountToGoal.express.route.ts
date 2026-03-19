import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { type AddAmountToGoalInputDto, AddAmountToGoalUseCase } from "../../../../../usecases/goal/AddAmountToGoal.usecase";

export type AddAmountToGoalResponseDto = {
    savedAmount: number
}

export class AddAmountToGoalRoute implements Route
{

    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly addAmountToGoalService: AddAmountToGoalUseCase
    ){}

    public static create(addAmountToGoalService: AddAmountToGoalUseCase): AddAmountToGoalRoute
    {   
        return new AddAmountToGoalRoute(
            `/goals/add/:id`,
            HttpMethod.PUT,
            addAmountToGoalService
        );
    }

    public getPath(): string {
        return this.path;
    }

    public getHttpMethod(): HttpMethod {
        return this.method;
    }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {   
            try
            {

                const { goalId, amount } = request.body;

                if(!goalId || !amount)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha nas informações no momento de inserir um valor na meta."
                    });
                    return;
                }

                const input: AddAmountToGoalInputDto = {
                    goalId,
                    amount
                }

                const output: AddAmountToGoalResponseDto = await this.addAmountToGoalService.execute(input);

                response.status(200).json({
                    success: true,
                    data: {
                        amount: output.savedAmount,
                        message: "Valor adicionado com sucesso!"
                    }
                });

            } catch(error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao inserir valor na meta.`
                });
            }
        }     
    }

}