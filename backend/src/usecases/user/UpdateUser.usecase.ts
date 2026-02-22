import { genSaltSync, hashSync } from "bcrypt";
import { User } from "../../domain/user/entity/user.entity";
import type { UserGateway } from "../../domain/user/gateway/user.gateway";
import type { UseCase } from "../usecase";

export type UpdateUserInputDto = {
    user: User;
}

export type UpdateUserOutputDto = {
    user: User | null;
};

export class UpdateUserUseCase implements UseCase<UpdateUserInputDto, UpdateUserOutputDto>
{
    private constructor(private readonly userGateway: UserGateway)
    {}

    public static create(userGateway: UserGateway)
    {
        return new UpdateUserUseCase(userGateway);
    }

    public async execute(inputUser: UpdateUserInputDto): Promise<UpdateUserOutputDto> 
    {

        const hashedPassword = hashSync(
            inputUser.user.getHashedPassword(),
            genSaltSync(10)
        );

        const user = User.with({
            id: inputUser.user.getId(),
            name: inputUser.user.getName(),
            email: inputUser.user.getEmail(),
            hashedPassword: hashedPassword,
            createdAt: inputUser.user.getcreatedAt(),
            updateAt: inputUser.user.getUpdateAt()
        });

        const updatedUser = await this.userGateway.update(user);

        return { 
            user: updatedUser 
        };
    }
}