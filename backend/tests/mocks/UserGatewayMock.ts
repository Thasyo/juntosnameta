import type { User } from "../../src/domain/user/entity/user.entity";
import type { UserGateway } from "../../src/domain/user/gateway/user.gateway";

export class UserGatewayMock implements UserGateway 
{
    public users: User[] = [];
    public saveCalled = false;
    public saveCalledWith: User | null = null;

    async save(user: User): Promise<void>
    {
        this.saveCalled = true;
        this.saveCalledWith = user;
        this.users.push(user);
    }
}