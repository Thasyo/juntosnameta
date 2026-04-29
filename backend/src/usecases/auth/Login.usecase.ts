import { TokenGateway } from "../../domain/user/gateway/token.gateway"
import { UserGateway } from "../../domain/user/gateway/user.gateway"
import { UseCase } from "../usecase"

export type LoginInputDto = {
    email: string,
    password: string
}

export type LoginOutputDto = {
    success: boolean,
    message: string,
    user?: {
        id: string,
        name: string,
        email: string,
        role: string
    },
    token?: string
}

export class LoginUseCase implements UseCase<LoginInputDto, LoginOutputDto>
{
    private constructor(private readonly userGateway: UserGateway, private readonly tokenGateway: TokenGateway)
    {}

    public static create(userGateway: UserGateway, tokenGateway: TokenGateway): LoginUseCase
    {
        return new LoginUseCase(userGateway, tokenGateway);
    }

    public async execute(input: LoginInputDto): Promise<LoginOutputDto>
    {
        try
        {
            const user = await this.userGateway.findByEmail(input.email);

            if(!user)
            {
                throw new Error(`Invalid email or password!`);
            }

            const isPasswordValid = await user.validatePassword(input.password);

            if(!isPasswordValid)
            {
                throw new Error('Invalid email or password');
            }

            const token = this.tokenGateway.generate({
                sub: user.getId(),
                email: user.getEmail(),
                role: user.getRole(),
            });

            return {
                success: true,
                message: `Login Successful`,
                user: {
                    id: user.getId(),
                    name: user.getName(),
                    email: user.getEmail(),
                    role: user.getRole(),
                },
                token: token
            }

        } catch(error) {
            throw new Error(`O Login falhou: ${(error as Error).message}`);
        }
    }
}
