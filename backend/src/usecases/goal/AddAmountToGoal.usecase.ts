import { GoalTransaction } from "../../domain/goal/entity/GoalTransaction.entity";
import type { GoalProgressGateway } from "../../domain/goal/gateway/GoalProgress.gateway";
import type { GoalTransactionGateway } from "../../domain/goal/gateway/GoalTransaction.gateway";
import { UseCase } from "../usecase";

export type AddAmountToGoalInputDto = {
    goalId: string,
    amount: number
}

export type AddAmountToGoalOutputDto = {
    savedAmount: number
}

export class AddAmountToGoalUseCase implements UseCase<AddAmountToGoalInputDto, AddAmountToGoalOutputDto>
{

    private constructor( 
        private readonly goalProgressGateway: GoalProgressGateway, 
        private readonly goalTransactionGateway: GoalTransactionGateway)
    {}

    public static create(
        goalProgressGateway: GoalProgressGateway,
        goalTransactionGateway: GoalTransactionGateway
    ): AddAmountToGoalUseCase
    {
        return new AddAmountToGoalUseCase(
            goalProgressGateway,
            goalTransactionGateway
        );  
    }

    public async execute(input: AddAmountToGoalInputDto): Promise<AddAmountToGoalOutputDto> 
    {   

        const progress = await this.goalProgressGateway.findByGoalId(input.goalId);

        if(!progress)
        {
            throw new Error(`Não existe progresso da meta consultada.`);
        }

        const transaction = GoalTransaction.create(input);

        await progress.addAmount(input.amount);

        this.goalTransactionGateway.save(transaction);
        this.goalProgressGateway.update(progress);

        return {
            savedAmount: progress.getSavedAmount()
        }

    }

}