export interface PasswordToken {
    generate(userId: string): Promise<string>,
    validate(token: string): Promise<string | null>,
    invalidate(token: string): Promise<void>
}