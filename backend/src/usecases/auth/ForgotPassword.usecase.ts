import { PasswordToken } from "../../domain/user/gateway/passwordToken.gateway";
import { UserGateway } from "../../domain/user/gateway/user.gateway";
import { MailGateway } from "../../domain/user/gateway/mail.gateway";
import { UseCase } from "../usecase";

const BASE_URL = process.env.ALLOWED_ORIGINS || 'http://localhost:5173';

export type ForgotPasswordInputDto = {
    email: string
}

export type ForgotPasswordOutputDto = {
    message: string
}

export class ForgotPasswordUseCase implements UseCase<ForgotPasswordInputDto, ForgotPasswordOutputDto>
{

    private constructor(
        private readonly userGateway: UserGateway,
        private readonly passwordToken: PasswordToken,
        private readonly mailGateway: MailGateway
    ){}

    public static create(
        userGateway: UserGateway,
        passwordToken: PasswordToken,
        mailGateway: MailGateway
    ): ForgotPasswordUseCase
    {
        return new ForgotPasswordUseCase(userGateway, passwordToken, mailGateway);
    }

    public async execute(input: ForgotPasswordInputDto): Promise<ForgotPasswordOutputDto>
    {
        try
        {
            const user = await this.userGateway.findByEmail(input.email);

            if (!user) {
                return {
                    message: "Se o e-mail informado estiver cadastrado, você receberá as instruções para recuperação em instantes."
                };
            }
            
            const token = await this.passwordToken.generate(user.getId());
            const link = `${BASE_URL}/reset-password?token=${token}`;

            const emailHtml = `
                <div style="font-family: sans-serif; line-height: 1.6; color: #1a1a1a; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
                    <div style="background-color: #00a34c; padding: 32px; text-align: center;">
                        <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: -0.025em;">Juntos na Meta</h1>
                    </div>
                
                    <div style="padding: 32px; background-color: #ffffff;">
                        <h2 style="margin-top: 0; color: #111827;">Recuperação de Senha</h2>
                        <p>Olá,</p>
                        <p>Recebemos uma solicitação para redefinir a senha da sua conta. Se você não fez essa solicitação, pode ignorar este e-mail com segurança.</p>
                        
                        <div style="text-align: center; margin: 40px 0;">
                        <a href="${link}" 
                            style="background-color: #00a34c; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
                            Redefinir minha senha
                        </a>
                        </div>
                        
                        <p style="font-size: 14px; color: #64748b;">
                        Este link expirará em <strong>15 minutos</strong> por motivos de segurança.
                        </p>
                        
                        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 32px 0;" />
                        
                        <p style="font-size: 12px; color: #94a3b8;">
                            Se o botão acima não funcionar, copie e cole o link abaixo no seu navegador:<br />
                            <span style="color: #00a34c;">${link}</span>
                        </p>
                    </div>
                
                    <div style="background-color: #f8fafc; padding: 24px; text-align: center; font-size: 12px; color: #64748b;">
                        <p style="margin: 0;">Organize suas finanças e alcance seus objetivos.</p>
                        <p style="margin: 4px 0 0;">&copy; ${new Date().getFullYear()} Juntos na Meta</p>
                    </div>
                </div>
            `;

            await this.mailGateway.send(
                user.getEmail(),
                "🔐 Recuperação de Senha - Juntos na Meta",
                emailHtml
            );

            return {
                message: "Se o e-mail informado estiver cadastrado, você receberá as instruções para recuperação em instantes."
            };

        } catch(error) {
            console.error(`${(error as Error).message}`);
            throw new Error(`O processo de resetar a senha falhou.`);
        } 
    }

}