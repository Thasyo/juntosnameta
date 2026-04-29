import { GoalProgressGateway } from "../../domain/goal/gateway/GoalProgress.gateway";
import type { GoalGateway } from "../../domain/goal/gateway/Goal.gateway";
import type { ChallengeType } from "../../domain/goal/entity/Goal.entity";
import type { UseCase } from "../usecase";

export type FindGoalByIdInputDto = {
    id: string
}

export type FindGoalByIdOutputDto = {
    id: string,
    title: string,
    description: string,
    targetAmount: number,
    savedAmount: number,
    deadline: string,
    createdAt: string,
    progress: number,
    challengeType: ChallengeType,
    maxBlockValue?: number | undefined
}

export class FindGoalByIdUseCase implements UseCase<FindGoalByIdInputDto, FindGoalByIdOutputDto>
{
    private constructor(
        private readonly goalGateway: GoalGateway,
        private readonly goalProgressGateway: GoalProgressGateway
    ) {}

    public static create(goalGateway: GoalGateway, goalProgressGateway: GoalProgressGateway): FindGoalByIdUseCase
    {
        return new FindGoalByIdUseCase(goalGateway, goalProgressGateway);
    }

    public async execute(input: FindGoalByIdInputDto): Promise<FindGoalByIdOutputDto>
    {
        const goal = await this.goalGateway.findById(input.id);

        if (!goal) throw new Error(`Meta não encontrada.`);

        const progress = await this.goalProgressGateway.findByGoalId(input.id);
        const savedAmount = progress?.getSavedAmount() ?? 0;

        return {
            id: goal.getId(),
            title: goal.getTitle(),
            description: goal.getDescription(),
            targetAmount: goal.getTargetAmount(),
            savedAmount,
            deadline: goal.getDeadline(),
            createdAt: goal.getCreatedAt(),
            progress: goal.calculateProgress(savedAmount),
            challengeType: goal.getChallengeType(),
            ...(goal.getMaxBlockValue() !== undefined && { maxBlockValue: goal.getMaxBlockValue() }),
        };
    }
}
