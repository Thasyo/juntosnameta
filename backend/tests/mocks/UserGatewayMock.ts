import { User } from "../../src/domain/user/entity/user.entity";
import type { UserGateway } from "../../src/domain/user/gateway/user.gateway";

export class UserGatewayMock implements UserGateway 
{
    public users: User[] = [];

    public saveCalled = false;
    public saveCalledWith: User | null = null;

    public updateCalled = false;
    public updateCalledWith: User | null = null;

    public deleteCalled: string = "";
    public deleteCalledWith = false;

    public findByIdCalled: string = "";
    public findByIdWith = false;

    public findByEmailCalled: string = "";
    public findByEmailWith = false;

    async save(user: User): Promise<User | null>
    {
        this.saveCalled = true;
        this.saveCalledWith = user;
        this.users.push(user);
        return user;
    }

    async update(user: User): Promise<User | null>
    {
        this.updateCalled = true;
        this.updateCalledWith = user;
        this.users.push(user);
        return user;
    }

    async delete(id: string): Promise<boolean> {
        this.deleteCalled = id;
        this.deleteCalledWith = true;
        return true;
    }

    async findById(id: string): Promise<User | null> {
        
        const user = User.with({
            id: id,
            name: "teste",
            email: "teste@teste.com",
            hashedPassword: "teste",
            createdAt: "teste",
            updateAt: "teste"
        });

        this.findByIdCalled = id;

        return this.findByIdCalled === "" ? null : user;
    }

    async findByEmail(email: string): Promise<User | null> {
        const user = User.with({
            id: 'testando_id',
            name: "teste",
            email: email,
            hashedPassword: "teste",
            createdAt: "teste",
            updateAt: "teste"
        });

        this.findByEmailCalled = email;

        return this.findByEmailCalled === "" ? null : user;
    }

    reset(): void {
        this.users = [];
        this.saveCalled = false;
        this.saveCalledWith = null;
    }   
}