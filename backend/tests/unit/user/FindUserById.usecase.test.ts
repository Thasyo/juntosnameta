import { describe, expect, it, beforeEach, jest } from '@jest/globals';
import { UserGatewayMock } from '../../../tests/mocks/UserGatewayMock';
import { User } from '../../../src/domain/user/entity/user.entity';
import { FindUserByIdUseCase, type FindUserByIdInputDto } from '../../../src/usecases/user/FindUserById.usecase';

describe('FindUserById UseCase', () => {
    let userGateway: UserGatewayMock;
    let useCase: FindUserByIdUseCase;
    let validInput: FindUserByIdInputDto;

    beforeEach(() => {
        userGateway = new UserGatewayMock();
        useCase = FindUserByIdUseCase.create(userGateway);
        validInput = {
            id: '123teste'
        }
    });

    describe('FindUserById.execute()', () => {

        it('should find a user by ID with successfully', async () => {
            const response = await useCase.execute(validInput);

            expect(response.user?.getId()).toBe(validInput.id);
            expect(userGateway.findByIdCalled).toBe(response.user?.getId());
        });

        it('should return null when the find fails', async () => {
            jest.spyOn(userGateway, 'findById').mockResolvedValueOnce(null);

            const response = await useCase.execute(validInput);

            expect(response.user?.getId()).not.toBe(validInput.id);
            expect(userGateway.findByIdCalled).toBe("");
        });
    });
});