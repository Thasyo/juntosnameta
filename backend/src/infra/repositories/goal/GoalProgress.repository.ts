import type { PrismaClient } from "@prisma/client/extension";
import type { GoalProgressGateway } from "../../../domain/goal/gateway/GoalProgress.gateway"; 
import { GoalProgress } from "../../../domain/goal/entity/GoalProgress.entity";

export class GoalProgressRepository implements GoalProgressGateway
{

    private constructor(private readonly prismaClient: PrismaClient)
    {}

    public static create(prismaClient: PrismaClient)
    {
        return new GoalProgressRepository(prismaClient);
    }

    public async save(progress: GoalProgress): Promise<boolean> 
    {
        try
        {
            const response = await this.prismaClient.GoalProgress.create({ data: {
                id: progress.getId(),
                savedAmount: progress.getSavedAmount(),
                createdAt: progress.getCreatedAt(),
                updatedAt: progress.getUpdatedAt(),
                goal: {
                    connect: {
                        id: progress.getGoalId()
                    }
                }
            }});

            if(!response)
            {
                return false;
            } 

            return true;
        } catch(error) {
            console.error(`Erro ao criar progresso da meta: ${error}`);
            throw new Error(`Falha ao criar progresso da meta: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async update(progress: GoalProgress): Promise<boolean> 
    {
        try
        {
            const response = await this.prismaClient.GoalProgress.update({
                where: { 
                    id: progress.getId()
                },
                data: { 
                    id: progress.getId(),
                    savedAmount: progress.getSavedAmount(),
                    createdAt: new Date(progress.getCreatedAt()).toISOString(),
                    updatedAt: new Date().toISOString(),
                    goal: {
                        connect: {
                            id: progress.getGoalId()
                        }
                    }
                }
            });

            if(!response)
            {
                return false;
            }

            return true;

        } catch(error) {
            console.error(`Erro ao atualizar progresso da meta: ${error}`);
            throw new Error(`Falha ao atualizar progresso da meta: ${error instanceof Error ? error.message : error}`);
        }    
    }

    public async findByGoalId(goalId: string): Promise<GoalProgress | null> 
    {
        try
        {
            const response = await this.prismaClient.GoalProgress.findUnique({
                where: {
                    goalId: goalId
                }
            });
                        
            if(!response)
            {
                return null;
            }
                        
            return GoalProgress.with({
                id: response.id,
                goalId: response.goalId,
                savedAmount: Number(response.savedAmount),
                createdAt: response.createdAt,
                updatedAt: response.updatedAt
            });

        } catch(error) {
            console.error(`Erro ao buscar progresso da meta por ID: ${error}`);
            throw new Error(`Falha ao buscar progresso da meta por ID: ${error instanceof Error ? error.message : error}`);
        }
    }
}