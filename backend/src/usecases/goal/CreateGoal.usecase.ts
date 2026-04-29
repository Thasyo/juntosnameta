import { Goal, type ChallengeType } from "../../domain/goal/entity/Goal.entity";
import { GoalProgress } from "../../domain/goal/entity/GoalProgress.entity";
import type { GoalGateway } from "../../domain/goal/gateway/Goal.gateway";
import type { GoalProgressGateway } from "../../domain/goal/gateway/GoalProgress.gateway";
import type { UseCase } from "../usecase";

export type CreateGoalInputDto = {
    title: string
    description: string
    targetAmount: number
    deadline: string
    userID: string
    challengeType?: ChallengeType | undefined
    maxBlockValue?: number | undefined
}

export type CreateGoalOutputDto = {
    goalID: string
}

export class CreateGoalUseCase implements UseCase<CreateGoalInputDto, CreateGoalOutputDto>
{
    private constructor(
        private readonly goalGateway: GoalGateway,
        private readonly goalProgressGateway: GoalProgressGateway
    ) {}

    public static create(goalGateway: GoalGateway, goalProgressGateway: GoalProgressGateway): CreateGoalUseCase
    {
        return new CreateGoalUseCase(goalGateway, goalProgressGateway);
    }

    public async execute(input: CreateGoalInputDto): Promise<CreateGoalOutputDto>
    {
        const goal = Goal.create({
            title: input.title,
            description: input.description,
            deadline: input.deadline,
            targetAmount: input.targetAmount,
            userID: input.userID,
            ...(input.challengeType !== undefined && { challengeType: input.challengeType }),
            ...(input.maxBlockValue !== undefined && { maxBlockValue: input.maxBlockValue }),
        });

        const progress = GoalProgress.create({
            goalId: goal.getId(),
            savedAmount: 0
        });

        await this.goalGateway.save(goal);
        await this.goalProgressGateway.save(progress);

        return { goalID: goal.getId() };
    }
}
