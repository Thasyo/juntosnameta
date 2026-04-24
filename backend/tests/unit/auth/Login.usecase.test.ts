import { describe, expect, it, beforeEach } from '@jest/globals';
import { LoginUseCase } from '../../../src/usecases/auth/Login.usecase';
import { UserGatewayMock } from '../../mocks/UserGatewayMock';
import { TokenGatewayMock } from '../../mocks/TokenGatewayMock';
import { User } from '../../../src/domain/user/entity/user.entity';
import { hashSync } from 'bcrypt';

describe('LoginUseCase', () => {
    let userGateway: UserGatewayMock;
    let tokenGateway: TokenGatewayMock;
    let useCase: LoginUseCase;

    const VALID_PASSWORD = 'senha123';
    const HASHED_PASSWORD = hashSync(VALID_PASSWORD, 10);

    beforeEach(() => {
        userGateway = new UserGatewayMock();
        tokenGateway = new TokenGatewayMock();
        useCase = LoginUseCase.create(userGateway, tokenGateway);

        userGateway.userToReturn = User.with({
            id: 'user-123',
            name: 'Test User',
            email: 'test@example.com',
            hashedPassword: HASHED_PASSWORD,
            createdAt: new Date().toISOString(),
            updateAt: new Date().toISOString()
        });
    });

    describe('execute()', () => {
        it('should return success with user data and token on valid credentials', async () => {
            const result = await useCase.execute({
                email: 'test@example.com',
                password: VALID_PASSWORD
            });

            expect(result.success).toBe(true);
            expect(result.token).toBe('mock-jwt-token');
            expect(result.user?.id).toBe('user-123');
            expect(result.user?.name).toBe('Test User');
            expect(result.user?.email).toBe('test@example.com');
        });

        it('should call tokenGateway.generate on successful login', async () => {
            await useCase.execute({ email: 'test@example.com', password: VALID_PASSWORD });

            expect(tokenGateway.generateCalled).toBe(true);
        });

        it('should throw when user email is not registered', async () => {
            userGateway.findByEmailReturnNull = true;

            await expect(
                useCase.execute({ email: 'notfound@example.com', password: VALID_PASSWORD })
            ).rejects.toThrow('O Login falhou');
        });

        it('should throw when password is incorrect', async () => {
            await expect(
                useCase.execute({ email: 'test@example.com', password: 'wrong-password' })
            ).rejects.toThrow('O Login falhou');
        });

        it('should not generate a token when login fails', async () => {
            userGateway.findByEmailReturnNull = true;

            try {
                await useCase.execute({ email: 'test@example.com', password: VALID_PASSWORD });
            } catch {
                // expected
            }

            expect(tokenGateway.generateCalled).toBe(false);
        });

        it('should pass user id and email to token payload', async () => {
            await useCase.execute({ email: 'test@example.com', password: VALID_PASSWORD });

            expect(tokenGateway.generateCalledWith).toMatchObject({
                sub: 'user-123',
                email: 'test@example.com'
            });
        });
    });
});
