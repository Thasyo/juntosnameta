import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const adminMiddleware = (request: Request, response: Response, next: NextFunction) =>
{
    const token = request.cookies.token;

    if (!token) {
        return response.status(401).json({ success: false, message: "Token ausente." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { sub: string; role?: string };

        if (decoded.role !== "ADMIN") {
            return response.status(403).json({ success: false, message: "Acesso negado. Área restrita a administradores." });
        }

        (request as any).userId = decoded.sub;
        (request as any).userRole = decoded.role;
        next();

    } catch (error) {
        return response.status(401).json({ success: false, message: "Token inválido." });
    }
};
