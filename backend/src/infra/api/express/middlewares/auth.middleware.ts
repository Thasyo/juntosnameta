import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authMiddleware = (request: Request, response: Response, next: NextFunction) =>
{
    const token = request.cookies.token;

    if (!token) {
        return response.status(401).json({ success: false, message: "Token ausente." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { sub: string };
        (request as any).userId = decoded.sub;
        next();

    } catch (error) {
        return response.status(401).json({
            success: false, 
            message: "Token inválido." 
        });
    }
};