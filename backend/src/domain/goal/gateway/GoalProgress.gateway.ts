import { GoalProgress } from "../entity/GoalProgress.entity"

export interface GoalProgressGateway {
    save(progress: GoalProgress): Promise<void>;
    update(progress: GoalProgress): Promise<void>;
    findByGoalId(goalId: string): Promise<GoalProgress | null>;
}
