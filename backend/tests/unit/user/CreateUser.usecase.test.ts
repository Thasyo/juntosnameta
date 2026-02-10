import { describe, expect, it, beforeEach } from '@jest/globals';
import { CreateUserUseCase, type CreateUserInputDto } from '../../../src/usecases/user/CreateUser.usecase';
import { UserGatewayMock } from '../../../tests/mocks/UserGatewayMock';
import { compareSync } from 'bcrypt';

describe('CreateUser UseCase', () => {
    //Arrange
    let userGateway: UserGatewayMock;
    let useCase: CreateUserUseCase;
    let validInput: CreateUserInputDto;

    beforeEach(() => {
        userGateway = new UserGatewayMock();
        useCase = CreateUserUseCase.create(userGateway);
        validInput = {
            name: 'test',
            email: 'tes@gmail.com',
            password: 'test123'
        }
    });

    describe('CreateUser.execute()', () => {
        it('should create a user successfully', async () => {
            await useCase.execute(validInput);        

            expect(userGateway.saveCalled).toBe(true);
            expect(userGateway.users).toHaveLength(1);
        });
        
        it('should hash the password it is ok', async () => {
            const response = await useCase.execute(validInput);

            expect(compareSync(validInput.password, response.user!.getHashedPassword())).toBe(true);
            expect(response.user?.getHashedPassword()).not.toBe(validInput.password);
        });

        it('should create user with correct name', async () => {
            const response = await useCase.execute(validInput);
            
            expect(response.user?.getName()).toBe(validInput.name);
        });

        it('should create user with correct email', async () => {
            const response = await useCase.execute(validInput);
            
            expect(response.user?.getEmail()).toBe(validInput.email);
        });

        it('should generate unique ids for different users', async () => {
            const input1 = { ...validInput, email: 'user1@example.com' };
            const input2 = { ...validInput, email: 'user2@example.com' };

            await useCase.execute(input1);
            const user1Id = userGateway.saveCalledWith?.getId();
            
            await useCase.execute(input2);
            const user2Id = userGateway.saveCalledWith?.getId();

            expect(user1Id).toBeDefined();
            expect(user2Id).toBeDefined();
            expect(user1Id).not.toBe(user2Id);
        });

        it('should call gateway save method', async () => {
            await useCase.execute(validInput);

            expect(userGateway.saveCalled).toBe(true);
        });

        it('should create multiple users correctly', async () => {
            const input1 = { name: 'User 1', email: 'user1@example.com', password: 'pass1' };
            const input2 = { name: 'User 2', email: 'user2@example.com', password: 'pass2' };
            const input3 = { name: 'User 3', email: 'user3@example.com', password: 'pass3' };

            await useCase.execute(input1);
            await useCase.execute(input2);
            await useCase.execute(input3);

            expect(userGateway.users).toHaveLength(3);
            expect(userGateway.users[0]?.getName()).toBe('User 1');
            expect(userGateway.users[1]?.getName()).toBe('User 2');
            expect(userGateway.users[2]?.getName()).toBe('User 3');
        });

        it('should set createdAt and updateAt on user creation', async () => {
            await useCase.execute(validInput);
            const savedUser = userGateway.saveCalledWith;
            
            expect(savedUser?.getcreatedAt()).toBeDefined();
            expect(savedUser?.getUpdateAt()).toBeDefined();
        });
    });
});