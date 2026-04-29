import { describe, expect, it, beforeEach } from '@jest/globals';
import { ForgotPasswordUseCase } from '../../../src/usecases/auth/ForgotPassword.usecase';
import { UserGatewayMock } from '../../mocks/UserGatewayMock';
import { PasswordTokenMock } from '../../mocks/PasswordTokenMock';
import { MailGatewayMock } from '../../mocks/MailGatewayMock';

const GENERIC_MESSAGE = 'Se o e-mail informado estiver cadastrado, você receberá as instruções para recuperação em instantes.';

describe('ForgotPasswordUseCase', () => {
    let userGateway: UserGatewayMock;
    let passwordToken: PasswordTokenMock;
    let mailGateway: MailGatewayMock;
    let useCase: ForgotPasswordUseCase;

    beforeEach(() => {
        userGateway = new UserGatewayMock();
        passwordToken = new PasswordTokenMock();
        mailGateway = new MailGatewayMock();
        useCase = ForgotPasswordUseCase.create(userGateway, passwordToken, mailGateway);
    });

    describe('execute()', () => {
        it('should return generic message without sending email when email is not registered', async () => {
            userGateway.findByEmailReturnNull = true;

            const result = await useCase.execute({ email: 'unknown@example.com' });

            expect(result.message).toBe(GENERIC_MESSAGE);
            expect(mailGateway.sendCalled).toBe(false);
            expect(passwordToken.generateCalled).toBe(false);
        });

        it('should generate a reset token when email is registered', async () => {
            await useCase.execute({ email: 'teste@teste.com' });

            expect(passwordToken.generateCalled).toBe(true);
        });

        it('should send an email to the registered address', async () => {
            await useCase.execute({ email: 'teste@teste.com' });

            expect(mailGateway.sendCalled).toBe(true);
            expect(mailGateway.sendCalledWith?.to).toBe('teste@teste.com');
        });

        it('should return generic message after successfully sending the email', async () => {
            const result = await useCase.execute({ email: 'teste@teste.com' });

            expect(result.message).toBe(GENERIC_MESSAGE);
        });

        it('should throw when the mail service fails', async () => {
            mailGateway.shouldThrow = true;

            await expect(
                useCase.execute({ email: 'teste@teste.com' })
            ).rejects.toThrow('O processo de resetar a senha falhou.');
        });

        it('should include a reset link with the generated token in the email body', async () => {
            await useCase.execute({ email: 'teste@teste.com' });

            expect(mailGateway.sendCalledWith?.body).toContain('mock-reset-token');
        });
    });
});
