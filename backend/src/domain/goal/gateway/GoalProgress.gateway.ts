import { GoalProgress } from "../entity/GoalProgress.entity"

export interface GoalProgressGateway {
    save(progress: GoalProgress): Promise<boolean>;
    update(progress: GoalProgress): Promise<boolean>;
    findByGoalId(goalId: string): Promise<GoalProgress | null>;
}
