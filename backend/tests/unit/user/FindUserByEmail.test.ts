import { describe, expect, it, beforeEach, jest } from '@jest/globals';
import { UserGatewayMock } from '../../../tests/mocks/UserGatewayMock';
import { FindUserByEmailUseCase, type FindUserByEmailInputDto } from '../../../src/usecases/user/FindUserByEmail.usecase';

describe('FindUserByEmail UseCase', () => {

    let userGateway: UserGatewayMock;
    let useCase: FindUserByEmailUseCase;
    let validInput: FindUserByEmailInputDto;

    beforeEach(() => {
        userGateway = new UserGatewayMock();
        useCase = FindUserByEmailUseCase.create(userGateway);
        validInput = {
            email: 'teste@gmail.com'
        }
    });
    
    describe('FindUserByEmail.execute()', () => {

        it('should find a user by email with successfully', async () => {
            const response = await useCase.execute(validInput);

            expect(response.user?.getEmail()).toBe(validInput.email);
            expect(userGateway.findByEmailCalled).toBe(response.user?.getEmail());
        });

        it('should return null when the find fails', async () => {
            jest.spyOn(userGateway, 'findByEmail').mockResolvedValueOnce(null);

            const response = await useCase.execute(validInput);

            expect(response.user?.getEmail()).not.toBe(validInput.email);
            expect(userGateway.findByEmailCalled).toBe("");
        });
    });

});