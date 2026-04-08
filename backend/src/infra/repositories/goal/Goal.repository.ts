import type { PrismaClient } from "@prisma/client/extension";
import type { GoalGateway } from "../../../domain/goal/gateway/Goal.gateway"; 
import { Goal } from "../../../domain/goal/entity/Goal.entity";

export class GoalRepository implements GoalGateway
{

    private constructor(private readonly prismaClient: PrismaClient)
    {}

    public static create(prismaClient: PrismaClient)
    {
        return new GoalRepository(prismaClient);
    }

    public async save(goal: Goal): Promise<boolean>
    {   
        try
        {
            const response = await this.prismaClient.Goal.create({ data: {
                id: goal.getId(),
                title: goal.getTitle(),
                description: goal.getDescription(),
                targetAmount: goal.getTargetAmount(),
                deadline: new Date(goal.getDeadline()).toISOString(),
                createdAt: goal.getCreatedAt(),
                updatedAt: goal.getUpdatedAt(),
                user: {
                    connect: {
                        id: goal.getUserID()
                    }
                }
            }});

            if(!response)
            {
                return false;
            } 

            return true;

        } catch(error) {
            console.error(`Erro ao criar meta: ${error}`);
            throw new Error(`Falha ao criar meta: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async update(goal: Goal): Promise<boolean> 
    {
        try
        {
            const response = await this.prismaClient.Goal.update({
                where: { 
                    id: goal.getId()
                },
                data: { 
                    id: goal.getId(),
                    title: goal.getTitle(),
                    description: goal.getDescription(),
                    targetAmount: goal.getTargetAmount(),
                    deadline: new Date(goal.getDeadline()).toISOString(),
                    createdAt: new Date(goal.getCreatedAt()).toISOString(),
                    updatedAt: new Date().toISOString(),
                    user: {
                        connect: {
                            id: goal.getUserID()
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
            console.error(`Erro ao atualizar meta: ${error}`);
            throw new Error(`Falha ao atualizar meta: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async delete(id: string): Promise<boolean> 
    {
        try
        {
            const response = await this.prismaClient.Goal.delete({
                where: {
                    id: id
                },
            });

            if(!response)
            {
                return false;
            }

            return true;

        } catch(error) {
            console.error(`Erro ao deletar meta: ${error}`);
            throw new Error(`Falha ao deletar meta: ${error instanceof Error ? error.message : error}`);
        } 
    }

    public async findById(id: string): Promise<Goal | null> 
    {
        try
        {

            const response = await this.prismaClient.Goal.findUnique({
                where: {
                    id: id
                }
            });
            
            if(!response)
            {
                return null;
            }
            
            return Goal.with({
                id: response.id,
                title: response.title,
                description: response.description,
                targetAmount: response.targetAmount,
                deadline: response.deadline,
                userID: response.userId,
                createdAt: response.createdAt,
                updatedAt: response.updatedAt
            });

        } catch(error) {
            console.error(`Erro ao buscar meta por ID: ${error}`);
            throw new Error(`Falha ao buscar meta por ID: ${error instanceof Error ? error.message : error}`);
        }  
    }

    public async findByUserId(userID: string): Promise<Goal[]> 
    {

        try
        {
            const response = await this.prismaClient.Goal.findMany({
                where: { userId: userID }
            });

            if(!response)
            {
                return [];
            }
                
            return response.map((goal: any) => 
                Goal.with({
                    id: goal.id,
                    title: goal.title,
                    description: goal.description,
                    targetAmount: goal.targetAmount,
                    deadline: goal.deadline,
                    userID: goal.userId,
                    createdAt: goal.createdAt,
                    updatedAt: goal.updatedAt
                })
            );
            
        } catch(error) {
            console.error(`Erro ao buscar metas do usuário por ID: ${error}`);
            throw new Error(`Falha ao buscar metas do usuário por ID: ${error instanceof Error ? error.message : error}`);
        }
    }
}