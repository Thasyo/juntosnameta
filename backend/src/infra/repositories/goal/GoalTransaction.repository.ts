import { PrismaClient } from "@prisma/client/extension";
import { GoalTransactionGateway } from "../../../domain/goal/gateway/GoalTransaction.gateway";
import { GoalTransaction } from "../../../domain/goal/entity/GoalTransaction.entity";

export class GoalTransactionRepository implements GoalTransactionGateway
{

    private constructor(private prismaClient: PrismaClient)
    {}

    public static create(prismaClient: PrismaClient): GoalTransactionRepository
    {
        return new GoalTransactionRepository(prismaClient);
    }

    public async save(transaction: GoalTransaction): Promise<boolean>
    {
        try
        {   
            const response = await this.prismaClient.GoalTransaction.create({ data: {
                id: transaction.getId(),
                amount: transaction.getAmount(),
                type: transaction.getType(),
                createdAt: transaction.getCreatedAt(),
                goal: {
                    connect: {
                        id: transaction.getGoalId()
                    }
                }
            }});

            if(!response){
                return false;
            }

            return true;

        } catch(error) {
            console.error(`Ocorreu um erro na tentativa de adicionar o valor na meta: ${error}`);
            throw new Error(`Erro ao tentar inserir valor na meta: ${error}`);
        } 
    }

}