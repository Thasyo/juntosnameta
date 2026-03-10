import { Goal } from "../entity/Goal.entity";

export interface GoalGateway {
    save(goal: Goal): Promise<void>;
    update(goal: Goal): Promise<void>;
    delete(id: string): Promise<void>;
    findById(id: string): Promise<Goal | null>;
    findByUserId(userID: string): Promise<Goal[]>
}