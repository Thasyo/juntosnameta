import { describe, expect, it, beforeEach, jest } from '@jest/globals';
import { UpdateUserUseCase, type UpdateUserInputDto } from '../../../src/usecases/user/UpdateUser.usecase';
import { UserGatewayMock } from '../../../tests/mocks/UserGatewayMock';
import { compareSync } from 'bcrypt';
import { User } from '../../../src/domain/user/entity/user.entity';

describe('UpdateUser UseCase', () => {
    //Arrange
    let userGateway: UserGatewayMock;
    let useCase: UpdateUserUseCase;
    let validInput: UpdateUserInputDto;

    beforeEach(() => {
        userGateway = new UserGatewayMock();
        useCase = UpdateUserUseCase.create(userGateway);
        validInput = {
            user: User.with({
                id: "1",
                name: "teste",
                email: "teste@gmail.com",
                hashedPassword: "teste123",
                createdAt: new Date().toISOString(),
                updateAt: new Date().toISOString()
        })};
    });

    describe('UpdateUser.execute()', () => {
        it('should update a user with successfully', async () => {
            //Act
            const response = await useCase.execute(validInput);

            //Assert  
            expect(userGateway.updateCalled).toBe(true);
            expect(userGateway.users).toHaveLength(1);
            expect(response.user).not.toBeNull();
            expect(response.user?.getId()).toBe(validInput.user.getId());
            expect(response.user?.getName()).toBe(validInput.user.getName());
            expect(response.user?.getEmail()).toBe(validInput.user.getEmail());
            expect(response.user?.getcreatedAt()).toBe(validInput.user.getcreatedAt());
            expect(response.user?.getUpdateAt()).toBe(validInput.user.getUpdateAt());
            expect(compareSync(validInput.user.getHashedPassword(), response.user!.getHashedPassword())).toBe(true);
        });

        it('should return null when update fails', async () => {
            //Arrange
            jest.spyOn(userGateway, 'update').mockResolvedValueOnce(null);

            //Act
            const response = await useCase.execute(validInput);

            //Assert
            expect(userGateway.updateCalled).toBe(false);
            expect(userGateway.users).toHaveLength(0);
            expect(response.user).toBeNull();
        });
    });
});