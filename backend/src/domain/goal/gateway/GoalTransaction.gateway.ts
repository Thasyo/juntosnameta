import { GoalTransaction } from "../entity/GoalTransaction.entity";

export interface GoalTransactionGateway {
    save(transaction: GoalTransaction): Promise<boolean>;
}