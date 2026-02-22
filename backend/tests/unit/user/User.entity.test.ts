import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { User, type CreateUserProps } from "../../../src/domain/user/entity/user.entity";

describe('User Entity', () => {
    let validUserProps: CreateUserProps;

    beforeEach(() => {
        validUserProps = {
            name: 'user test',
            email: 'test@gmail.com',
            hashedPassword: 'test123'
        }
    });

    describe('User.create()', () => {

        it('should create user with valid props', () => {
            //Arrange & Act
            const user = User.create(validUserProps);

            //Assert
            expect(user).toBeInstanceOf(User);
            expect(user.getName()).toBe(validUserProps.name);
            expect(user.getEmail()).toBe(validUserProps.email);
            expect(user.getHashedPassword()).toBe(validUserProps.hashedPassword);
        });

        it('should generate unique ID when creating user', () => {
            const user1 = User.create(validUserProps);
            const user2 = User.create(validUserProps);

            expect(user1.getId()).not.toBe(user2.getId());
        });

        it('should generate id in UUID format', () => {
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            const user = User.create(validUserProps);

            expect(user.getId()).toMatch(uuidRegex);
        });

        it('should generate createdAt when creating user', () => {
            const user = User.create(validUserProps);

            expect(user.getcreatedAt()).toBeDefined();
            expect(new Date(user.getcreatedAt()).toISOString()).toBe(user.getcreatedAt());
        });

        it('should generate updateAt when creating user', () => {
            const user = User.create(validUserProps);

            expect(user.getUpdateAt()).toBeDefined();
            expect(new Date(user.getUpdateAt()).toISOString()).toBe(user.getUpdateAt());
        });

        it('should set createdAt and updateAt with same value on creation', () => {
            const user = User.create(validUserProps);

            expect(user.getUpdateAt()).toBeDefined();
            expect(user.getcreatedAt()).toBeDefined();
            expect(user.getcreatedAt()).toBe(user.getUpdateAt());
        });
    });

    describe('User.with()', () => {
        const userProps = {
            id: '123e4567-e89b-12d3-a456-426614174000',
            name: 'test',
            email: 'test@gmail.com',
            hashedPassword: 'test123',
            createdAt: '2024-01-01T00:00:00.000Z',
            updateAt: '2024-01-01T00:00:00.000Z'
        }

        const user = User.with(userProps);

        expect(user.getId()).toBe(userProps.id);
        expect(user.getName()).toBe(userProps.name);
        expect(user.getEmail()).toBe(userProps.email);
        expect(user.getHashedPassword()).toBe(userProps.hashedPassword);
        expect(user.getcreatedAt()).toBe(userProps.createdAt);
        expect(user.getUpdateAt()).toBe(userProps.updateAt);
    });
})