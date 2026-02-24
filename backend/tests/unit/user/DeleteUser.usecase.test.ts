import { describe, expect, it, beforeEach, jest } from '@jest/globals';
import { UserGatewayMock } from '../../../tests/mocks/UserGatewayMock';
import { DeleteUserOutputDto, DeleteUserUseCase, type DeletUserInputDto } from '../../../src/usecases/user/DeleteUser.usecase';

describe('DeleteUser UseCase', () => {
    //Arrange
    let userGateway: UserGatewayMock;
    let useCase: DeleteUserUseCase;
    let validInput: DeletUserInputDto;

    beforeEach(() => {
        userGateway = new UserGatewayMock();
        useCase = DeleteUserUseCase.create(userGateway);
        validInput = {
            id: '1'
        }
    });

    describe('DeleteUser.execute()', () => {

        it('should delete a user with successfullly', async () => {

            const response: DeleteUserOutputDto = await useCase.execute(validInput);

            expect(userGateway.deleteCalled).toBe(validInput.id);
            expect(userGateway.deleteCalledWith).toBe(true);
            expect(response.isDeleted).toBe(true);
            expect(response.isDeleted).toBeDefined();
        });

        it('should return false when delete fails', async () => {
            //Arrange
            jest.spyOn(userGateway, 'delete').mockResolvedValueOnce(false);

            //Act
            const response = await useCase.execute(validInput);

            //Assert
            expect(userGateway.deleteCalled).toBe("");
            expect(userGateway.deleteCalledWith).toBe(false);
            expect(response.isDeleted).toBe(false);
        });

    });
});