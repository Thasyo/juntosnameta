import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { ResetPasswordInputDto, ResetPasswordUseCase } from "../../../../../usecases/auth/ResetPassword.usecase";

export class ResetPasswordRoute implements Route 
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly resetPasswordService: ResetPasswordUseCase
    ){}

    public static create(resetPasswordService: ResetPasswordUseCase): ResetPasswordRoute 
    {
        return new ResetPasswordRoute(
            `/auth/reset-password`,
            HttpMethod.POST,
            resetPasswordService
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

    public getHandler() {
        return async (request: Request, response: Response) =>
        {
            try
            {
                const { token, newPassword } = request.body;

                console.log(token, newPassword);

                if (!token || !newPassword)
                {
                    response.status(400).json({
                        success: false,
                        message: "Token e nova senha são obrigatórios."
                    });
                    return;
                }

                const input: ResetPasswordInputDto = { token, newPassword };
                const output = await this.resetPasswordService.execute(input);

                if (!output.success)
                {
                    response.status(400).json({
                        success: false,
                        message: output.message
                    });
                    return;
                }

                response.status(200).json({
                    success: true,
                    message: output.message
                });

            } catch (error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : "Erro ao redefinir senha."
                });
            }
        };
    }
}