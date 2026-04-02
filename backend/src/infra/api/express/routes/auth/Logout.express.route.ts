import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";

export class LogoutRoute implements Route 
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod
    ){}

    public static create(): LogoutRoute 
    {
        return new LogoutRoute(
            `/auth/logout`,
            HttpMethod.POST);
    }

    public getPath() {
        return this.path;
    }

    public getHttpMethod(): HttpMethod {
        return this.method;
    }

    public getHandler() {
        return async (request: Request, response: Response) => 
        {
            response.clearCookie("token", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                path: "/"
            });

            response.status(200).json({
                success: true,
                message: "Logout realizado com sucesso."
            });
        };
    }
}