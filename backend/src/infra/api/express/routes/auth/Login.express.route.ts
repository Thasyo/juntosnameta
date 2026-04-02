import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { LoginInputDto, LoginUseCase } from "../../../../../usecases/auth/Login.usecase";

export type LoginResponseDto = {
    success: boolean,
    message: string,
    user?: {
        id: string,
        name: string,
        email: string
    },
    token?: string
}

export class LoginRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly loginService: LoginUseCase
    ){}

    public static create(loginService: LoginUseCase): LoginRoute
    {
        return new LoginRoute(
            `/auth/login`,
            HttpMethod.POST,
            loginService
        );
    }

    public getPath()
    {
        return this.path;
    }

    public getHttpMethod(): HttpMethod
    {
        return this.method;    
    }

    public getHandler()
    {
        return async(request: Request, response: Response) => 
        {
            try
            {
                const { email, password } = request.body;

                if(!email || !password)
                {
                    response.status(400).json({
                        success: false,
                        message: "Falha nas informações de Login."
                    });

                    return;
                }

                const input: LoginInputDto = { email, password };

                const output: LoginResponseDto = await this.loginService.execute(input);

                if (output.success && output.token) {
                    response.cookie('token', output.token, {
                        httpOnly: true,
                        secure: process.env.NODE_ENV === "production",
                        sameSite: 'lax',
                        maxAge: 1000 * 60 * 60 * 24,
                        path: '/',
                    });
                }

                response.status(200).json({
                    success: output.success,
                    message: output.message,
                    user: output.success ? {
                        id: output.user?.id,
                        email: output.user?.email,
                        name: output.user?.name
                    } : undefined
                });

            } catch(error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : `Erro ao tentar iniciar Login.`
                });
            }
        }
    }

}