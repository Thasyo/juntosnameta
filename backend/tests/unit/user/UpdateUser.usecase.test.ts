import { describe, expect, it, beforeEach, jest } from '@jest/globals';
import { UpdateUserUseCase, type UpdateUserInputDto } from '../../../src/usecases/user/UpdateUser.usecase';
import { UserGatewayMock } from '../../../tests/mocks/UserGatewayMock';

describe('UpdateUser UseCase', () => {
    let userGateway: UserGatewayMock;
    let useCase: UpdateUserUseCase;
    let validInput: UpdateUserInputDto;

    beforeEach(() => {
        userGateway = new UserGatewayMock();
        useCase = UpdateUserUseCase.create(userGateway);
        validInput = {
            user: {
                id: 'user-123',
                name: 'Updated Name',
                email: 'updated@gmail.com'
            }
        };
    });

    describe('UpdateUser.execute()', () => {
        it('should update a user successfully', async () => {
            const response = await useCase.execute(validInput);

            expect(userGateway.updateCalled).toBe(true);
            expect(response.success).toBe(true);
        });

        it('should return the updated user in response.data', async () => {
            const response = await useCase.execute(validInput);

            expect(response.data).not.toBeNull();
            expect(response.data?.getName()).toBe(validInput.user.name);
            expect(response.data?.getEmail()).toBe(validInput.user.email);
        });

        it('should throw when the user is not found', async () => {
            userGateway.findByIdReturnNull = true;

            await expect(useCase.execute(validInput)).rejects.toThrow(
                `Usuário com id '${validInput.user.id}' não encontrado.`
            );
        });

        it('should return null in response.data when update returns null', async () => {
            jest.spyOn(userGateway, 'update').mockResolvedValueOnce(null);

            const response = await useCase.execute(validInput);

            expect(response.data).toBeNull();
        });
    });
});
