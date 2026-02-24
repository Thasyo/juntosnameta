import { UserGateway } from "../../domain/user/gateway/user.gateway";
import { UseCase } from "../usecase";

export type DeletUserInputDto = {
    id: string;
}

export type DeleteUserOutputDto = {
    isDeleted: boolean
};

export class DeleteUserUseCase implements UseCase<DeletUserInputDto, DeleteUserOutputDto>
{
    private constructor(private readonly userGateway: UserGateway)
    {}

    public static create(userGateway: UserGateway)
    {
        return new DeleteUserUseCase(userGateway);
    }

    public async execute(input: DeletUserInputDto): Promise<DeleteUserOutputDto> {
        
        const isDeletedUser = await this.userGateway.delete(input.id);

        return {
            isDeleted: isDeletedUser
        };
    }
}