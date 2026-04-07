import type { PrismaClient } from "@prisma/client/extension";
import type { UserGateway } from "../../../domain/user/gateway/user.gateway";
import { User } from "../../../domain/user/entity/user.entity";

export class UserRepository implements UserGateway
{
    private constructor(private readonly prismaClient: PrismaClient)
    {}

    public static create(prismaClient: PrismaClient)
    {
        return new UserRepository(prismaClient);
    }

    public async save(input: User): Promise<User | null>
    {
        try
        {
            const response = await this.prismaClient.User.create({ data: {
                id: input.getId(),
                name: input.getName(),
                email: input.getEmail(),
                password: input.getHashedPassword(),
                createdAt: input.getcreatedAt(),
                updatedAt: input.getUpdateAt(),
            }});

            if(!response)
            {
                return null;
            }
            
            return User.with({
                id: response.id,
                name: response.name,
                email: response.email,
                hashedPassword: response.password,
                createdAt: response.createdAt,
                updateAt: response.updatedAt
            });
        } catch(error) {
            console.error(`Erro ao criar usuário: ${error}`);
            throw new Error(`Falha ao criar usuário: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async update(user: User): Promise<User | null> 
    {
        try
        {
            const response = await this.prismaClient.User.update({
                where: { 
                    id: user.getId()
                },
                data: {
                    name: user.getName(),
                    email: user.getEmail(),
                    password: user.getHashedPassword(), 
                    updatedAt: new Date().toISOString()
                }
            });

            if(!response)
            {
                return null;
            }

            return User.with({
                id: response.id,
                name: response.name,
                email: response.email,
                hashedPassword: response.password,
                createdAt: response.createdAt,
                updateAt: response.updatedAt
            });
        } catch(error) {
            console.error(`Erro ao atualizar usuário: ${error}`);
            throw new Error(`Falha ao atualizar usuário: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async delete(id: string): Promise<boolean> 
    {
        try
        {
            const response = await this.prismaClient.User.delete({
                where: {
                    id: id
                },
            });

            if(!response)
            {
                return false;
            }

            return true;

        }catch(error) {
            console.error(`Erro ao deletar usuário: ${error}`);
            throw new Error(`Falha ao deletar usuário: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async findById(id: string): Promise<User | null> 
    {
        try
        {
            if (!id)
            {
                throw new Error("O ID do usuário não foi fornecido.");
            }

            const response = await this.prismaClient.User.findUnique({
                where: { id: id }
            });

            if(!response)
            {
                return null;
            }

            return User.with({
                id: response.id,
                name: response.name,
                email: response.email,
                hashedPassword: response.password,
                createdAt: response.createdAt,
                updateAt: response.updatedAt
            });
        } catch(error) {
            console.error(`Erro ao buscar usuário por ID: ${error}`);
            throw new Error(`Falha ao tentar buscar usuário por ID: ${error instanceof Error ? error.message : error}`);
        }
    }

    public async findByEmail(email: string): Promise<User | null> 
    {
        try
        {
            const response = await this.prismaClient.User.findUnique({
                where: { email: email }
            });

            if(!response)
            {
                return null;
            }

            return User.with({
                id: response.id,
                name: response.name,
                email: response.email,
                hashedPassword: response.password,
                createdAt: response.createdAt,
                updateAt: response.updatedAt
            });

        } catch(error) {
            console.error(`Erro ao buscar usuário por email: ${error}`);
            throw new Error(`Falha ao tentar buscar usuário por email: ${error instanceof Error ? error.message : error}`);
        }
    }
}