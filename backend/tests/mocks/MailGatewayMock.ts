import type { MailGateway } from "../../src/domain/user/gateway/mail.gateway";

export class MailGatewayMock implements MailGateway {
    public sendCalled = false;
    public sendCalledWith: { to: string; subject: string; body: string } | null = null;
    public shouldThrow = false;

    async send(to: string, subject: string, body: string): Promise<void> {
        if (this.shouldThrow) throw new Error('Mail service unavailable');
        this.sendCalled = true;
        this.sendCalledWith = { to, subject, body };
    }
}
