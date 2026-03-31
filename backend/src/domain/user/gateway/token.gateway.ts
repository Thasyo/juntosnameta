export interface TokenGateway {
    generate(payload: object, expiresIn?: string): string;
}