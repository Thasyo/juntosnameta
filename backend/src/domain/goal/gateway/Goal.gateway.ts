import { Goal } from "../entity/Goal.entity";

export interface GoalGateway {
    save(goal: Goal): Promise<boolean>;
    update(goal: Goal): Promise<boolean>;
    delete(id: string): Promise<boolean>;
    findById(id: string): Promise<Goal | null>;
    findByUserId(userID: string): Promise<Goal[]>
}