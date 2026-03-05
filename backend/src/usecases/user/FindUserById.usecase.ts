import { UserGateway } from "../../domain/user/gateway/user.gateway";
import { User } from "../../domain/user/entity/user.entity";
import { UseCase } from "../usecase";

export type FindUserByIdInputDto = {
    id: string
}

export type FindUserByIdOutputDto = {
    user: User | null
}

export class FindUserByIdUseCase implements UseCase<FindUserByIdInputDto, FindUserByIdOutputDto>
{
    private constructor(private readonly userGateway: UserGateway){}

    public static create(userGateway: UserGateway)
    {
        return new FindUserByIdUseCase(userGateway);
    }

    public async execute({ id }: FindUserByIdInputDto): Promise<FindUserByIdOutputDto> 
    {
        const user = await this.userGateway.findById(id);

        return {
            user: user
        };
    }
}