import { GoalTransaction } from "../entity/GoalTransaction.entity";

export interface GoalTransactionGateway {
    save(transaction: GoalTransaction): Promise<boolean>;
    findByGoalId(goalId: string): Promise<GoalTransaction[]>;
    findLastByGoalIds(goalIds: string[], limit: number): Promise<GoalTransaction[]>;
}