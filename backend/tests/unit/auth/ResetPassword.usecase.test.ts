import { describe, expect, it, beforeEach } from '@jest/globals';
import { ResetPasswordUseCase } from '../../../src/usecases/auth/ResetPassword.usecase';
import { UserGatewayMock } from '../../mocks/UserGatewayMock';
import { PasswordTokenMock } from '../../mocks/PasswordTokenMock';

describe('ResetPasswordUseCase', () => {
    let userGateway: UserGatewayMock;
    let passwordToken: PasswordTokenMock;
    let useCase: ResetPasswordUseCase;

    beforeEach(() => {
        userGateway = new UserGatewayMock();
        passwordToken = new PasswordTokenMock();
        useCase = ResetPasswordUseCase.create(userGateway, passwordToken);

        // Default: valid token resolves to a known userId
        passwordToken.validateReturnValue = 'user-123';
    });

    describe('execute()', () => {
        it('should return success and update the user password with a valid token', async () => {
            const result = await useCase.execute({
                token: 'mock-reset-token',
                newPassword: 'novasenha123'
            });

            expect(result.success).toBe(true);
            expect(result.message).toBe('Senha alterada com sucesso!');
        });

        it('should call userGateway.update after a valid password reset', async () => {
            await useCase.execute({ token: 'mock-reset-token', newPassword: 'novasenha123' });

            expect(userGateway.updateCalled).toBe(true);
        });

        it('should invalidate the token after a successful password reset', async () => {
            await useCase.execute({ token: 'mock-reset-token', newPassword: 'novasenha123' });

            expect(passwordToken.invalidateCalled).toBe(true);
            expect(passwordToken.invalidateCalledWith).toBe('mock-reset-token');
        });

        it('should return failure when token is invalid or expired', async () => {
            passwordToken.validateReturnValue = null;

            const result = await useCase.execute({
                token: 'expired-token',
                newPassword: 'novasenha123'
            });

            expect(result.success).toBe(false);
            expect(result.message).toBe('Token inválido ou expirado.');
        });

        it('should return failure when user is not found for the token', async () => {
            userGateway.findByIdReturnNull = true;

            const result = await useCase.execute({
                token: 'mock-reset-token',
                newPassword: 'novasenha123'
            });

            expect(result.success).toBe(false);
            expect(result.message).toBe('Usuário não encontrado.');
        });

        it('should not invalidate the token when the reset fails', async () => {
            passwordToken.validateReturnValue = null;

            await useCase.execute({ token: 'expired-token', newPassword: 'novasenha123' });

            expect(passwordToken.invalidateCalled).toBe(false);
        });

        it('should store the new password as a hash, not plain text', async () => {
            await useCase.execute({ token: 'mock-reset-token', newPassword: 'novasenha123' });

            const updatedUser = userGateway.updateCalledWith;
            expect(updatedUser?.getHashedPassword()).not.toBe('novasenha123');
            expect(updatedUser?.getHashedPassword()).toMatch(/^\$2[ab]\$\d+\$/);
        });
    });
});
