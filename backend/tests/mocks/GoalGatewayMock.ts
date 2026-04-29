import { Goal } from "../../src/domain/goal/entity/Goal.entity";
import type { GoalGateway } from "../../src/domain/goal/gateway/Goal.gateway";

export class GoalGatewayMock implements GoalGateway {
    public goals: Goal[] = [];
    public goalToReturn: Goal | null = null;

    public saveCalled = false;
    public updateCalled = false;
    public deleteCalled = false;

    async save(goal: Goal): Promise<boolean> {
        this.saveCalled = true;
        this.goals.push(goal);
        return true;
    }

    async update(goal: Goal): Promise<boolean> {
        this.updateCalled = true;
        return true;
    }

    async delete(id: string): Promise<boolean> {
        this.deleteCalled = true;
        return true;
    }

    async findById(id: string): Promise<Goal | null> {
        return this.goalToReturn;
    }

    async findByUserId(userID: string): Promise<Goal[]> {
        return this.goals;
    }
}
