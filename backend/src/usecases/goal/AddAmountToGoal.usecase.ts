import { GoalTransaction, TransactionType } from "../../domain/goal/entity/GoalTransaction.entity";
import type { GoalProgressGateway } from "../../domain/goal/gateway/GoalProgress.gateway";
import type { GoalTransactionGateway } from "../../domain/goal/gateway/GoalTransaction.gateway";
import { UseCase } from "../usecase";

export type AddAmountToGoalInputDto = {
    goalId: string,
    amount: number,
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

        progress.addAmount(input.amount);

        const isSavedTransaction = await this.goalTransactionGateway.save(transaction);

        if(!isSavedTransaction)
        {
            throw new Error(`Ocorreu um erro ao tentar salvar transação de retirada de valor!`);
        }

        const isUpdatedProgress = await this.goalProgressGateway.update(progress);

        if(!isUpdatedProgress)
        {
            throw new Error(`Ocorreu um erro ao tentar atualizar progresso da meta.`);
        }

        return {
            savedAmount: progress.getSavedAmount()
        }

    }

}