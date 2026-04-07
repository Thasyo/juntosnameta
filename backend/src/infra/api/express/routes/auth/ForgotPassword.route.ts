import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { ForgotPasswordInputDto, ForgotPasswordUseCase } from "../../../../../usecases/auth/ForgotPassword.usecase";

export class ForgotPasswordRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly forgotPasswordService: ForgotPasswordUseCase
    ){}

    public static create(forgotPasswordService: ForgotPasswordUseCase): ForgotPasswordRoute
    {
        return new ForgotPasswordRoute(
            `/auth/forgot-password`,
            HttpMethod.POST,
            forgotPasswordService
        );
    }

    public getPath(): string
    {
        return this.path;
    }

    public getHttpMethod(): HttpMethod
    {
        return this.method;
    }

    public getHandler()
    {
        return async (request: Request, response: Response) => 
        {
            try {
                const { email } = request.body;

                if (!email) {
                    response.status(400).json({
                        success: false,
                        message: "O e-mail é obrigatório."
                    });
                    return;
                }

                const input: ForgotPasswordInputDto = { email };
                const output = await this.forgotPasswordService.execute(input);

                response.status(200).json({
                    success: true,
                    message: output.message
                });

            } catch (error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : "Erro ao processar solicitação de senha."
                });
            }
        };
    }
}