import type { UserGateway } from "../../domain/user/gateway/user.gateway";
import type { UseCase } from "../usecase";

export type FindAllUsersOutputDto = {
    users: Array<{
        id: string;
        name: string;
        email: string;
        role: string;
        createdAt: string;
    }>;
};

export class FindAllUsersUseCase implements UseCase<void, FindAllUsersOutputDto>
{
    private constructor(private readonly userGateway: UserGateway) {}

    public static create(userGateway: UserGateway): FindAllUsersUseCase
    {
        return new FindAllUsersUseCase(userGateway);
    }

    public async execute(): Promise<FindAllUsersOutputDto>
    {
        const users = await this.userGateway.findAll();
        return {
            users: users.map(u => ({
                id: u.getId(),
                name: u.getName(),
                email: u.getEmail(),
                role: u.getRole(),
                createdAt: u.getcreatedAt(),
            }))
        };
    }
}
