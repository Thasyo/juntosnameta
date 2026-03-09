import { UserGateway } from "../../domain/user/gateway/user.gateway";
import { User } from "../../domain/user/entity/user.entity";
import { UseCase } from "../usecase";

export type FindUserByEmailInputDto = {
    email: string
}

export type FindUserByEmailOutputDto = {
    user: User | null
}

export class FindUserByEmailUseCase implements UseCase<FindUserByEmailInputDto, FindUserByEmailOutputDto>
{
    private constructor(private readonly userGateway: UserGateway)
    {}

    public static create(userGateway: UserGateway)
    {
        return new FindUserByEmailUseCase(userGateway);
    }

    public async execute({ email }: FindUserByEmailInputDto): Promise<FindUserByEmailOutputDto>
    {
        const user = await this.userGateway.findByEmail(email);

        return {
            user: user
        }
    }
}