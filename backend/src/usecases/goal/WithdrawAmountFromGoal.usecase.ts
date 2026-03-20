import { UseCase } from "../usecase";
import type { GoalProgressGateway } from "../../domain/goal/gateway/GoalProgress.gateway";
import type { GoalTransactionGateway } from "../../domain/goal/gateway/GoalTransaction.gateway";
import { GoalTransaction, TransactionType } from "../../domain/goal/entity/GoalTransaction.entity";

export type WithdrawAmountFromGoalInputDto = {
    goalId: string,
    amount: number
}

export type WithdrawAmountFromGoalOutputDto = {
    savedAmount: number
}

export class WithdrawAmountFromGoalUseCase implements UseCase<WithdrawAmountFromGoalInputDto, WithdrawAmountFromGoalOutputDto>
{

    private constructor(
        private readonly goalProgressGateway: GoalProgressGateway, 
        private readonly goalTransactionGateway: GoalTransactionGateway)
    {}

    public static create(
        goalProgressGateway: GoalProgressGateway,
        goalTransactionGateway: GoalTransactionGateway
    ): WithdrawAmountFromGoalUseCase
    {
        return new WithdrawAmountFromGoalUseCase(goalProgressGateway, goalTransactionGateway);
    }

    public async execute(input: WithdrawAmountFromGoalInputDto): Promise<WithdrawAmountFromGoalOutputDto> 
    {
        
        const progress = await this.goalProgressGateway.findByGoalId(input.goalId);

        if(!progress)
        {
            throw new Error(`Não existe progresso da meta consultada.`);
        }

        const transaction = GoalTransaction.create(input);

        progress.withdrawAmount(input.amount);
        transaction.markAsWithdraw();

        await this.goalTransactionGateway.save(transaction);
        await this.goalProgressGateway.update(progress);

        return {
            savedAmount: progress.getSavedAmount()
        }

    }

}