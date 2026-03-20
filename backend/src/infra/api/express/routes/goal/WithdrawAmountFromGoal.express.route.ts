import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { type WithdrawAmountFromGoalInputDto, WithdrawAmountFromGoalUseCase } from "../../../../../usecases/goal/WithdrawAmountFromGoal.usecase";

export type WithdrawAmountFromGoalResponseDto = {
    savedAmount: number
}

export class WithdrawAmountFromGoalRoute implements Route
{

    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly withdrawAmountFromGoalService: WithdrawAmountFromGoalUseCase
    ){}

    public static create(withdrawAmountFromGoalService: WithdrawAmountFromGoalUseCase): WithdrawAmountFromGoalRoute
    {
        return new WithdrawAmountFromGoalRoute(
            `/goals/withdraw/:id`,
            HttpMethod.PUT,
            withdrawAmountFromGoalService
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
                const { goalId, amount } = request.body

                if(!goalId || !amount)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha nas informações no momento de retirar valor da meta."
                    });
                    return;
                }

                const input: WithdrawAmountFromGoalInputDto = { 
                    goalId,
                    amount
                }

                const output: WithdrawAmountFromGoalResponseDto = await this.withdrawAmountFromGoalService.execute(input);

                response.status(200).json({
                    success: true,
                    data: {
                        amount: output.savedAmount,
                        message: "Valor retirado com sucesso!"
                    }
                });

            } catch(error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao retirar valor na meta.`
                });
            }
        }    
    }

}