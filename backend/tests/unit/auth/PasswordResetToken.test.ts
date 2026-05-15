import { describe, expect, it, beforeEach, jest } from '@jest/globals';

jest.mock('uuid', () => ({ v4: () => 'test-token-uuid' }));

import { PasswordResetTokenRepository } from '../../../src/infra/repositories/auth/PasswordResetToken.repository';

const makePrisma = () => ({
    passwordResetToken: {
        deleteMany: jest.fn<() => Promise<unknown>>().mockResolvedValue({}),
        create: jest.fn<(args: { data: { token: string; userId: string; expiresAt: Date } }) => Promise<unknown>>()
            .mockResolvedValue({}),
        findUnique: jest.fn<() => Promise<unknown>>().mockResolvedValue(null),
        delete: jest.fn<() => Promise<unknown>>().mockResolvedValue({}),
    }
});

describe('PasswordResetTokenRepository', () => {
    let prisma: ReturnType<typeof makePrisma>;
    let repo: PasswordResetTokenRepository;

    beforeEach(() => {
        prisma = makePrisma();
        repo = PasswordResetTokenRepository.create(prisma as any);
    });

    describe('generate()', () => {
        it('should set expiresAt to exactly 15 minutes from now', async () => {
            const before = new Date();

            await repo.generate('user-123');

            const after = new Date();
            const { expiresAt } = (prisma.passwordResetToken.create.mock.calls[0] as any)[0].data as { expiresAt: Date };

            const diffFromBefore = (expiresAt.getTime() - before.getTime()) / 1000 / 60;
            const diffFromAfter  = (expiresAt.getTime() - after.getTime())  / 1000 / 60;

            // expiresAt deve estar ~15 minutos no futuro
            expect(diffFromBefore).toBeGreaterThanOrEqual(14.9);
            expect(diffFromAfter).toBeLessThanOrEqual(15.1);
        });

        it('should NOT set expiresAt several hours in the future (regression: setHours bug)', async () => {
            await repo.generate('user-123');

            const { expiresAt } = (prisma.passwordResetToken.create.mock.calls[0] as any)[0].data as { expiresAt: Date };
            const diffMinutes = (expiresAt.getTime() - Date.now()) / 1000 / 60;

            expect(diffMinutes).toBeLessThan(20);
        });

        it('should delete existing tokens for the same user before creating a new one', async () => {
            await repo.generate('user-123');

            expect(prisma.passwordResetToken.deleteMany).toHaveBeenCalledWith({
                where: { userId: 'user-123' }
            });
        });

        it('should return a non-empty token string', async () => {
            const token = await repo.generate('user-123');

            expect(typeof token).toBe('string');
            expect(token.length).toBeGreaterThan(0);
        });

        it('should save the token linked to the correct userId', async () => {
            await repo.generate('user-456');

            const savedData = (prisma.passwordResetToken.create.mock.calls[0] as any)[0].data as { userId: string };
            expect(savedData.userId).toBe('user-456');
        });
    });

    describe('validate()', () => {
        it('should return the userId for a valid, non-expired token', async () => {
            const futureDate = new Date(Date.now() + 10 * 60 * 1000);
            prisma.passwordResetToken.findUnique.mockResolvedValue({
                token: 'valid-token',
                userId: 'user-123',
                expiresAt: futureDate,
                user: {}
            } as any);

            const result = await repo.validate('valid-token');

            expect(result).toBe('user-123');
        });

        it('should return null for an expired token', async () => {
            const pastDate = new Date(Date.now() - 60 * 1000);
            prisma.passwordResetToken.findUnique.mockResolvedValue({
                token: 'expired-token',
                userId: 'user-123',
                expiresAt: pastDate,
                user: {}
            } as any);

            const result = await repo.validate('expired-token');

            expect(result).toBeNull();
        });

        it('should return null when the token does not exist', async () => {
            prisma.passwordResetToken.findUnique.mockResolvedValue(null as any);

            const result = await repo.validate('unknown-token');

            expect(result).toBeNull();
        });

        it('should invalidate the token after it is found to be expired', async () => {
            const pastDate = new Date(Date.now() - 60 * 1000);
            prisma.passwordResetToken.findUnique.mockResolvedValue({
                token: 'expired-token',
                userId: 'user-123',
                expiresAt: pastDate,
                user: {}
            } as any);

            await repo.validate('expired-token');

            expect(prisma.passwordResetToken.delete).toHaveBeenCalledWith({
                where: { token: 'expired-token' }
            });
        });
    });
});
