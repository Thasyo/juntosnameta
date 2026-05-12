import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { type GetGoalAnalyticsInputDto, GetGoalAnalyticsUseCase } from "../../../../../usecases/goal/GetGoalAnalytics.usecase";

export class GetGoalAnalyticsRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly getGoalAnalyticsService: GetGoalAnalyticsUseCase
    ) {}

    public static create(getGoalAnalyticsService: GetGoalAnalyticsUseCase): GetGoalAnalyticsRoute
    {
        return new GetGoalAnalyticsRoute(
            `/goals/analytics`,
            HttpMethod.GET,
            getGoalAnalyticsService
        );
    }

    public getPath(): string { return this.path; }
    public getHttpMethod(): HttpMethod { return this.method; }

    public getHandler()
    {
        return async (request: Request, response: Response) =>
        {
            try
            {
                const userId = (request as any).userId;

                if (!userId)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha nas informações ao buscar analytics."
                    });
                    return;
                }

                const input: GetGoalAnalyticsInputDto = { userId };
                const output = await this.getGoalAnalyticsService.execute(input);

                response.status(200).json({ success: true, data: output });

            } catch (error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao buscar analytics.`
                });
            }
        };
    }
}
