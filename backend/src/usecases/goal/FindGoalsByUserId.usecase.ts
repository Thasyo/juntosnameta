import type { GoalGateway } from "../../domain/goal/gateway/Goal.gateway";
import type { GoalProgressGateway } from "../../domain/goal/gateway/GoalProgress.gateway";
import type { ChallengeType } from "../../domain/goal/entity/Goal.entity";
import type { UseCase } from "../usecase";

export type FindGoalsByUserIdInputDto = {
    userId: string
}

export type FindGoalsByUserIdOutputDto = {
    goals: {
        id: string,
        title: string,
        targetAmount: number,
        savedAmount: number,
        progress: number,
        challengeType: ChallengeType,
        maxBlockValue?: number | undefined
    }[]
}

export class FindGoalsByUserIdUseCase implements UseCase<FindGoalsByUserIdInputDto, FindGoalsByUserIdOutputDto>
{
    private constructor(
        private readonly goalGateway: GoalGateway,
        private readonly goalProgressGateway: GoalProgressGateway
    ) {}

    public static create(goalGateway: GoalGateway, goalProgressGateway: GoalProgressGateway): FindGoalsByUserIdUseCase
    {
        return new FindGoalsByUserIdUseCase(goalGateway, goalProgressGateway);
    }

    public async execute(input: FindGoalsByUserIdInputDto): Promise<FindGoalsByUserIdOutputDto>
    {
        const goals = await this.goalGateway.findByUserId(input.userId);

        if (!goals || goals.length === 0) {
            return { goals: [] };
        }

        const progresses = await Promise.all(
            goals.map(goal => this.goalProgressGateway.findByGoalId(goal.getId()))
        );

        const progressMap = new Map(
            progresses
                .filter((p): p is NonNullable<typeof p> => p !== null)
                .map(progress => [progress.getGoalId(), progress])
        );

        const result = goals.map(goal => {
            const progress = progressMap.get(goal.getId());
            const savedAmount = progress?.getSavedAmount() ?? 0;

            return {
                id: goal.getId(),
                title: goal.getTitle(),
                targetAmount: goal.getTargetAmount(),
                savedAmount,
                progress: goal.calculateProgress(savedAmount),
                challengeType: goal.getChallengeType(),
                ...(goal.getMaxBlockValue() !== undefined && { maxBlockValue: goal.getMaxBlockValue() }),
            };
        });

        return { goals: result };
    }
}
