import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import type { CreateGoalUseCase, CreateGoalInputDto } from "../../../../../usecases/goal/CreateGoal.usecase";
import type { ChallengeType } from "../../../../../domain/goal/entity/Goal.entity";

export type CreateGoalResponseDto = {
    goalID: string
}

export class CreateGoalRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly createGoalService: CreateGoalUseCase
    ) {}

    public static create(createGoalService: CreateGoalUseCase)
    {
        return new CreateGoalRoute(`/goals`, HttpMethod.POST, createGoalService);
    }

    public getPath(): string { return this.path; }
    public getHttpMethod(): HttpMethod { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try
            {
                const { title, description, targetAmount, deadline, challengeType, maxBlockValue } = request.body;
                const userID = (request as any).userId;

                if (!title || !description || !targetAmount || !deadline || !userID) {
                    response.status(400).json({
                        success: false,
                        message: "Falha nas informações no momento de criação da meta."
                    });
                    return;
                }

                const input: CreateGoalInputDto = {
                    title,
                    description,
                    targetAmount,
                    deadline,
                    userID,
                    ...(challengeType !== undefined && { challengeType: challengeType as ChallengeType }),
                    ...(maxBlockValue != null && { maxBlockValue: Number(maxBlockValue) }),
                };

                const output: CreateGoalResponseDto = await this.createGoalService.execute(input);

                response.status(200).json({
                    success: true,
                    data: { id: output.goalID, message: "Meta criada com sucesso!" }
                });
            } catch (error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao criar meta.`
                });
            }
        };
    }
}
