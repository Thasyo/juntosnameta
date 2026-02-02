import { User } from "../../domain/user/entity/user.entity";
import  {  genSaltSync ,  hashSync  }  from  "bcrypt-ts";
import type { UserGateway } from "../../domain/user/gateway/user.gateway";
import type { UseCase } from "../usecase";

export type CreateUserInputDto = {
    name: string;
    email: string;
    password: string;
}

export type CreateUserOutputDto = void;

export class CreateUserUseCase implements UseCase<CreateUserInputDto, CreateUserOutputDto>
{
    private constructor(private readonly userGateway: UserGateway)
    {}

    public static create(userGateway: UserGateway)
    {
        return new CreateUserUseCase(userGateway);
    }

    public async execute({ name, email, password } : CreateUserInputDto): Promise<void>
    {

        const hashedPassword = hashSync(
            password,
            genSaltSync(10)
        );

        const user = User.create({
            name,
            email,
            hashedPassword
        });
        
        await this.userGateway.save(user);

    }
}