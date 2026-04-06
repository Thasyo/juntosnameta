import { User } from "../../domain/user/entity/user.entity";
import type { UserGateway } from "../../domain/user/gateway/user.gateway";
import type { UseCase } from "../usecase";

export type UpdateUserInputDto = {
    user: {
        id: string,
        name: string,
        email: string
    }
}

export type UpdateUserOutputDto = {
    success: boolean,
    data: User | null,
    message: string
};

export class UpdateUserUseCase implements UseCase<UpdateUserInputDto, UpdateUserOutputDto>
{
    private constructor(private readonly userGateway: UserGateway)
    {}

    public static create(userGateway: UserGateway)
    {
        return new UpdateUserUseCase(userGateway);
    }

    public async execute(input: UpdateUserInputDto): Promise<UpdateUserOutputDto> 
    {

        const user = await this.userGateway.findById(input.user.id);

        if(!user)
        {
            throw new Error(`Usuário com id '${input.user.id}' não encontrado.`);
        }

        user.update({
            name: input.user.name,
            email: input.user.email
        });

        const updatedUser = await this.userGateway.update(user);

        return { 
            success: true,
            data: updatedUser,
            message: `usuário atualizado com sucesso!`
        };
    }
}