import type { PrismaClient } from "@prisma/client/extension";
import type { UserGateway } from "../../../domain/user/gateway/user.gateway";
import type { User } from "../../../domain/user/entity/user.entity";

export class UserRepository implements UserGateway
{
    private constructor(private readonly prismaClient: PrismaClient)
    {}

    public static create(prismaClient: PrismaClient)
    {
        return new UserRepository(prismaClient);
    }

    public async save(input: User): Promise<void>
    {
        try
        {
            await this.prismaClient.User.create({ data: input });
        } catch(error) 
        {
            console.error(`Erro ao criar usuário: ${error}`);
            throw new Error(`Falha ao criar usuário ${input}`);
        }
    }

    public async update(user: User): Promise<void> 
    {}

    public async delete(id: string): Promise<void> 
    {}

    public async findByEmail(email: string): Promise<User | null> 
    {
        return null;
    }

    public async findById(id: string): Promise<User | null> 
    {
        return null;
    }
}