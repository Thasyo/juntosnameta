import type { PasswordToken } from "../../src/domain/user/gateway/passwordToken.gateway";

export class PasswordTokenMock implements PasswordToken {
    public generateCalled = false;
    public generateCalledWithUserId = '';
    public tokenToReturn = 'mock-reset-token';

    public validateReturnValue: string | null = 'mock-user-id';

    public invalidateCalled = false;
    public invalidateCalledWith = '';

    async generate(userId: string): Promise<string> {
        this.generateCalled = true;
        this.generateCalledWithUserId = userId;
        return this.tokenToReturn;
    }

    async validate(token: string): Promise<string | null> {
        return this.validateReturnValue;
    }

    async invalidate(token: string): Promise<void> {
        this.invalidateCalled = true;
        this.invalidateCalledWith = token;
    }
}
