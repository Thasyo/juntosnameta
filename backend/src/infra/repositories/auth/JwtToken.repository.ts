import jwt, { SignOptions } from 'jsonwebtoken';
import { TokenGateway } from '../../../domain/user/gateway/token.gateway';

export class JwtTokenRepository implements TokenGateway {

    private constructor(private readonly secret = process.env.JWT_SECRET)
    {}

    public static create(): JwtTokenRepository
    {
        return new JwtTokenRepository();
    }

    public generate(payload: object, expiresIn: string = process.env.JWT_EXPIRATION || '1h'): string 
    {
        if (!this.secret) {
            throw new Error("O JWT SECRET não está definido nas variáveis de ambiente.");
        }

        const options = {
            expiresIn: expiresIn as SignOptions['expiresIn']
        };

        return jwt.sign(payload, this.secret, options as SignOptions);
    }
}