import { Goal } from "../../domain/goal/entity/Goal.entity";
import type { GoalGateway } from "../../domain/goal/gateway/Goal.gateway";
import { UseCase } from "../usecase";

export type UpdateGoalInputDto = {
        id: string,
        title: string,
        description: string,
        targetAmount: number,
        deadline: string,
        userID: string,
        createdAt: string,
        updatedAt: string
}

export type UpdateGoalOutputDto = {
    success: boolean,
    message: string
}

export class UpdateGoalUseCase implements UseCase<UpdateGoalInputDto, UpdateGoalOutputDto>
{

    private constructor(private readonly goalGateway: GoalGateway)
    {}

    public static create(goalGateway: GoalGateway): UpdateGoalUseCase
    {
        return new UpdateGoalUseCase(goalGateway);
    }

    public async execute(input: UpdateGoalInputDto): Promise<UpdateGoalOutputDto> 
    {
        
        const goal = Goal.with({
            id: input.id,
            title: input.title,
            description: input.description,
            targetAmount: input.targetAmount,
            deadline: input.deadline,
            userID: input.userID,
            createdAt: input.createdAt,
            updatedAt: input.updatedAt
        });

        const updatedGoal = await this.goalGateway.update(goal);

        return {
            success: updatedGoal,
            message: updatedGoal ? `Usuário atualizado com sucesso!` : `Ocorreu um erro ao tentar atualizar usuário.`,
        };

    }

}