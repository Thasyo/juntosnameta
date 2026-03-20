import { UseCase } from "../usecase";
import type { GoalGateway } from "../../domain/goal/gateway/Goal.gateway";

export type DeleteGoalInputDto = {
    goalId: string
}

export type DeleteGoalOutputDto = {
    success: boolean,
    message: string
}

export class DeleteGoalUseCase implements UseCase<DeleteGoalInputDto, DeleteGoalOutputDto>
{

    private constructor(private readonly goalGateway: GoalGateway)
    {}

    public static create(goalGateway: GoalGateway): DeleteGoalUseCase
    {
        return new DeleteGoalUseCase(goalGateway);
    }

    public async execute(input: DeleteGoalInputDto): Promise<DeleteGoalOutputDto> 
    {
       
        const isDeleted = await this.goalGateway.delete(input.goalId);

        return {
            success: isDeleted,
            message: isDeleted ? `Meta deletada com sucesso!` : `Ocorreu um erro ao tentar deletar meta.`
        }

    }

}