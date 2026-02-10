import { User } from "../../domain/user/entity/user.entity";
import  {  genSaltSync ,  hashSync  }  from  "bcrypt";
import type { UserGateway } from "../../domain/user/gateway/user.gateway";
import type { UseCase } from "../usecase";

export type CreateUserInputDto = {
    name: string;
    email: string;
    password: string;
}

export type CreateUserOutputDto = {
    user: User | null;
};

export class CreateUserUseCase implements UseCase<CreateUserInputDto, CreateUserOutputDto>
{
    private constructor(private readonly userGateway: UserGateway)
    {}

    public static create(userGateway: UserGateway)
    {
        return new CreateUserUseCase(userGateway);
    }

    public async execute({ name, email, password } : CreateUserInputDto): Promise<CreateUserOutputDto>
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
        
        const createdUser = await this.userGateway.save(user);

        return {
            user: createdUser
        };

    }
}