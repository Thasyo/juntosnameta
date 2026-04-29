import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { UpdateGoalInputDto, UpdateGoalUseCase } from "../../../../../usecases/goal/UpdateGoal.usecase";
import type { ChallengeType } from "../../../../../domain/goal/entity/Goal.entity";

export type UpdateGoalResponseDto = {
    success: boolean,
    message: string
}

export class UpdateGoalRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly updateGoalService: UpdateGoalUseCase
    ) {}

    public static create(updateGoalService: UpdateGoalUseCase): UpdateGoalRoute
    {
        return new UpdateGoalRoute(`/goals/:id`, HttpMethod.PUT, updateGoalService);
    }

    public getPath(): string { return this.path; }
    public getHttpMethod(): HttpMethod { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try
            {
                const {
                    id, title, description, targetAmount, deadline, userID,
                    challengeType, maxBlockValue, createdAt, updatedAt
                } = request.body;

                if (!id || !title || !description || !targetAmount || !deadline || !userID || !createdAt || !updatedAt) {
                    response.status(400).json({
                        success: false,
                        message: "Falha nas informações no momento de atualizar meta."
                    });
                    return;
                }

                const input: UpdateGoalInputDto = {
                    id,
                    title,
                    description,
                    targetAmount,
                    deadline,
                    userID,
                    challengeType: (challengeType as ChallengeType) ?? "CLASSICO",
                    ...(maxBlockValue != null && { maxBlockValue: Number(maxBlockValue) }),
                    createdAt,
                    updatedAt
                };

                const output: UpdateGoalResponseDto = await this.updateGoalService.execute(input);
                response.status(200).json({ data: output });
            } catch (error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao tentar atualizar meta.`
                });
            }
        };
    }
}
