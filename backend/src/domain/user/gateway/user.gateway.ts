import { User } from "../entity/user.entity";

export interface UserGateway {
    save(user: User): Promise<User | null>;
    update(user: User): Promise<User | null>;
    delete(id: string): Promise<boolean>;
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    findAll(): Promise<User[]>;
}
