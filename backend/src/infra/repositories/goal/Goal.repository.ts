import type { PrismaClient } from "@prisma/client/extension";
import type { GoalGateway } from "../../../domain/goal/gateway/Goal.gateway";
import { Goal, type ChallengeType } from "../../../domain/goal/entity/Goal.entity";

export class GoalRepository implements GoalGateway
{
    private constructor(private readonly prismaClient: PrismaClient) {}

    public static create(prismaClient: PrismaClient)
    {
        return new GoalRepository(prismaClient);
    }

    private toEntity(goal: any): Goal
    {
        return Goal.with({
            id: goal.id,
            title: goal.title,
            description: goal.description,
            targetAmount: Number(goal.targetAmount),
            deadline: goal.deadline,
            userID: goal.userId,
            challengeType: (goal.challengeType as ChallengeType) ?? "CLASSICO",
            ...(goal.maxBlockValue != null && { maxBlockValue: Number(goal.maxBlockValue) }),
            createdAt: goal.createdAt,
            updatedAt: goal.updatedAt
        });
    }

    public async save(goal: Goal): Promise<boolean>
    {
        try
        {
            const response = await this.prismaClient.Goal.create({
                data: {
                    id: goal.getId(),
                    title: goal.getTitle(),
                    description: goal.getDescription(),
                    targetAmount: goal.getTargetAmount(),
                    deadline: new Date(goal.getDeadline()).toISOString(),
                    challengeType: goal.getChallengeType(),
                    maxBlockValue: goal.getMaxBlockValue() ?? null,
                    createdAt: goal.getCreatedAt(),
                    updatedAt: goal.getUpdatedAt(),
                    user: { connect: { id: goal.getUserID() } }
                }
            });
            return !!response;
        } catch (error) {
            console.error(`Erro ao criar meta: ${error}`);
            throw new Error(`Falha ao criar meta: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async update(goal: Goal): Promise<boolean>
    {
        try
        {
            const response = await this.prismaClient.Goal.update({
                where: { id: goal.getId() },
                data: {
                    title: goal.getTitle(),
                    description: goal.getDescription(),
                    targetAmount: goal.getTargetAmount(),
                    deadline: new Date(goal.getDeadline()).toISOString(),
                    challengeType: goal.getChallengeType(),
                    maxBlockValue: goal.getMaxBlockValue() ?? null,
                    updatedAt: new Date().toISOString(),
                    user: { connect: { id: goal.getUserID() } }
                }
            });
            return !!response;
        } catch (error) {
            console.error(`Erro ao atualizar meta: ${error}`);
            throw new Error(`Falha ao atualizar meta: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async delete(id: string): Promise<boolean>
    {
        try
        {
            const response = await this.prismaClient.Goal.delete({ where: { id } });
            return !!response;
        } catch (error) {
            console.error(`Erro ao deletar meta: ${error}`);
            throw new Error(`Falha ao deletar meta: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async findById(id: string): Promise<Goal | null>
    {
        try
        {
            const response = await this.prismaClient.Goal.findUnique({ where: { id } });
            return response ? this.toEntity(response) : null;
        } catch (error) {
            console.error(`Erro ao buscar meta por ID: ${error}`);
            throw new Error(`Falha ao buscar meta por ID: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async findByUserId(userID: string): Promise<Goal[]>
    {
        try
        {
            const response = await this.prismaClient.Goal.findMany({ where: { userId: userID } });
            return response ? response.map((g: any) => this.toEntity(g)) : [];
        } catch (error) {
            console.error(`Erro ao buscar metas do usuário: ${error}`);
            throw new Error(`Falha ao buscar metas do usuário: ${error instanceof Error ? error.message : error}`);
        }
    }
}
