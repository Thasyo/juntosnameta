import { PasswordToken } from "../../domain/user/gateway/passwordToken.gateway";
import { UserGateway } from "../../domain/user/gateway/user.gateway";
import { UseCase } from "../usecase";
import bcrypt, { genSaltSync } from "bcrypt";

export type ResetPasswordInputDto = {
    token: string;
    newPassword: string;
};

export type ResetPasswordOutputDto = {
    success: boolean;
    message: string;
};

export class ResetPasswordUseCase implements UseCase<ResetPasswordInputDto, ResetPasswordOutputDto> {
    private constructor(
        private readonly userGateway: UserGateway,
        private readonly passwordToken: PasswordToken
    ) {}

    public static create(
        userGateway: UserGateway,
        passwordToken: PasswordToken
    ): ResetPasswordUseCase {
        return new ResetPasswordUseCase(userGateway, passwordToken);
    }

    public async execute(input: ResetPasswordInputDto): Promise<ResetPasswordOutputDto> {
        try {
            const userId = await this.passwordToken.validate(input.token);

            if (!userId)
            {
                throw new Error("Token inválido ou expirado.");
            }

            const user = await this.userGateway.findById(userId);

            if (!user)
            {
                throw new Error("Usuário não encontrado.");
            }

            const hashedPassword = await bcrypt.hash(input.newPassword, genSaltSync(10));

            const data = {
                password: hashedPassword
            };

            user.update(data);

            console.log(user);

            await this.userGateway.update(user);

            await this.passwordToken.invalidate(input.token);

            return {
                success: true,
                message: "Senha alterada com sucesso!"
            };

        } catch (error) {
            return {
                success: false,
                message: (error as Error).message || "Falha ao redefinir a senha."
            };
        }
    }
}