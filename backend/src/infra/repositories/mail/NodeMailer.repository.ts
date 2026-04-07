import nodemailer, { Transporter } from "nodemailer";
import { MailGateway } from "../../../domain/user/gateway/mail.gateway";

export class NodemailerMailRepository implements MailGateway 
{
    private constructor(private readonly transporter: Transporter)
    {}

    public static create(): NodemailerMailRepository 
    {
        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            port: Number(process.env.MAIL_PORT),
            secure: process.env.MAIL_SECURE === "true",
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            },
        });

        return new NodemailerMailRepository(transporter);
    }

    public async send(to: string, subject: string, body: string): Promise<void> 
    {
        try 
        {
            await this.transporter.sendMail({
                from: `"${process.env.MAIL_FROM_NAME}" <${process.env.MAIL_FROM_EMAIL}>`,
                to,
                subject,
                html: body,
            });
        } catch (error) {
            console.error("Erro no Nodemailer:", error);
            throw new Error("Falha ao disparar e-mail de recuperação.");
        }
    }
}