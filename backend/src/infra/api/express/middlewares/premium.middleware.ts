import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { SubscriptionGateway } from "../../../../domain/subscription/gateway/subscription.gateway";

export const createPremiumMiddleware = (subscriptionGateway: SubscriptionGateway) => {
    return async (request: Request, response: Response, next: NextFunction) => {
        const token = request.cookies.token;

        if (!token) {
            return response.status(401).json({ success: false, message: "Autenticação necessária." });
        }

        let userId: string;
        let role: string | undefined;

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { sub: string; role?: string };
            userId = decoded.sub;
            role = decoded.role;
            (request as any).userId = userId;
            (request as any).userRole = role;
        } catch {
            return response.status(401).json({ success: false, message: "Token inválido." });
        }

        if (role === "ADMIN") {
            return next();
        }

        const subscription = await subscriptionGateway.findByUserId(userId);

        const hasPremiumAccess =
            subscription &&
            subscription.isActive() &&
            subscription.getPlanType() === "PREMIUM";

        if (!hasPremiumAccess) {
            return response.status(403).json({
                success: false,
                message: "Acesso exclusivo para assinantes do plano Premium.",
                requiredPlan: "PREMIUM",
            });
        }

        next();
    };
};
