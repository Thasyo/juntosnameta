import type { GoalGateway } from "../../domain/goal/gateway/Goal.gateway";
import type { GoalProgressGateway } from "../../domain/goal/gateway/GoalProgress.gateway";
import type { GoalTransactionGateway } from "../../domain/goal/gateway/GoalTransaction.gateway";
import type { UseCase } from "../usecase";

export type GetGoalAnalyticsInputDto = {
    userId: string
}

export type GetGoalAnalyticsOutputDto = {
    goals: {
        id: string
        title: string
        targetAmount: number
        savedAmount: number
        progress: number
        deadline: string
        createdAt: string
    }[]
    transactions: {
        id: string
        goalId: string
        goalTitle: string
        amount: number
        type: string
        createdAt: string
    }[]
    recentTransactions: {
        id: string
        goalId: string
        goalTitle: string
        amount: number
        type: string
        createdAt: string
    }[]
}

export class GetGoalAnalyticsUseCase implements UseCase<GetGoalAnalyticsInputDto, GetGoalAnalyticsOutputDto>
{
    private constructor(
        private readonly goalGateway: GoalGateway,
        private readonly goalProgressGateway: GoalProgressGateway,
        private readonly goalTransactionGateway: GoalTransactionGateway
    ) {}

    public static create(
        goalGateway: GoalGateway,
        goalProgressGateway: GoalProgressGateway,
        goalTransactionGateway: GoalTransactionGateway
    ): GetGoalAnalyticsUseCase
    {
        return new GetGoalAnalyticsUseCase(goalGateway, goalProgressGateway, goalTransactionGateway);
    }

    public async execute(input: GetGoalAnalyticsInputDto): Promise<GetGoalAnalyticsOutputDto>
    {
        const goals = await this.goalGateway.findByUserId(input.userId);

        if (!goals || goals.length === 0) {
            return { goals: [], transactions: [], recentTransactions: [] };
        }

        const goalIds = goals.map(g => g.getId());

        const [progresses, allTransactions, recentRaw] = await Promise.all([
            Promise.all(goals.map(g => this.goalProgressGateway.findByGoalId(g.getId()))),
            Promise.all(goals.map(g => this.goalTransactionGateway.findByGoalId(g.getId()))),
            this.goalTransactionGateway.findLastByGoalIds(goalIds, 10)
        ]);

        const progressMap = new Map(
            progresses
                .filter((p): p is NonNullable<typeof p> => p !== null)
                .map(p => [p.getGoalId(), p])
        );

        const goalsOutput = goals.map(goal => {
            const progress = progressMap.get(goal.getId());
            const savedAmount = progress?.getSavedAmount() ?? 0;
            return {
                id: goal.getId(),
                title: goal.getTitle(),
                targetAmount: goal.getTargetAmount(),
                savedAmount,
                progress: goal.calculateProgress(savedAmount),
                deadline: goal.getDeadline(),
                createdAt: goal.getCreatedAt()
            };
        });

        const titleMap = new Map(goals.map(g => [g.getId(), g.getTitle()]));

        const transactionsOutput = allTransactions
            .flat()
            .sort((a, b) => new Date(a.getCreatedAt()).getTime() - new Date(b.getCreatedAt()).getTime())
            .map(t => ({
                id: t.getId(),
                goalId: t.getGoalId(),
                goalTitle: titleMap.get(t.getGoalId()) ?? '',
                amount: t.getAmount(),
                type: t.getType(),
                createdAt: t.getCreatedAt()
            }));

        const recentTransactionsOutput = recentRaw.map(t => ({
            id: t.getId(),
            goalId: t.getGoalId(),
            goalTitle: titleMap.get(t.getGoalId()) ?? '',
            amount: t.getAmount(),
            type: t.getType(),
            createdAt: t.getCreatedAt()
        }));

        return { goals: goalsOutput, transactions: transactionsOutput, recentTransactions: recentTransactionsOutput };
    }
}
