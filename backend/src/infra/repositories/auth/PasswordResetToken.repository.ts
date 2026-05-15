import type { PrismaClient } from "@prisma/client/extension";
import { PasswordToken } from "../../../domain/user/gateway/passwordToken.gateway";
import { v4 as uuidv4 } from "uuid";

export class PasswordResetTokenRepository implements PasswordToken
{

    private constructor(private readonly prismaClient: PrismaClient)
    {}

    public static create(prismaClient: PrismaClient): PasswordResetTokenRepository
    {
        return new PasswordResetTokenRepository(prismaClient);
    }

    public async generate(userId: string): Promise<string>
    {
        const token = uuidv4();
        const expiresAt = new Date();
        expiresAt.setMinutes(expiresAt.getMinutes() + 15);

        await this.prismaClient.passwordResetToken.deleteMany({
            where: { userId }
        });

        await this.prismaClient.passwordResetToken.create({
            data: {
                token,
                userId,
                expiresAt,
            },
        });

        return token;
    }

    public async validate(token: string): Promise<string | null>
    {
        const resetToken = await this.prismaClient.passwordResetToken.findUnique({
            where: { token },
            include: { user: true }
        });

        if (!resetToken || resetToken.expiresAt < new Date())
        {
            if (resetToken) await this.invalidate(token);
            return null;
        }

        return resetToken.userId;
    }

    public async invalidate(token: string): Promise<void>
    {
        try
        {
            await this.prismaClient.passwordResetToken.delete({
                where: { token },
            });
        } catch (error) {
        }    
    }

}