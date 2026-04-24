import type { TokenGateway } from "../../src/domain/user/gateway/token.gateway";

export class TokenGatewayMock implements TokenGateway {
    public generateCalled = false;
    public generateCalledWith: object | null = null;
    public tokenToReturn = 'mock-jwt-token';

    generate(payload: object): string {
        this.generateCalled = true;
        this.generateCalledWith = payload;
        return this.tokenToReturn;
    }
}
