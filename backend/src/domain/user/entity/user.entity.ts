import bcrypt from 'bcrypt';

export type UserRole = "USER" | "ADMIN";

export type UserProps = {
    id: string,
    name: string,
    email: string,
    hashedPassword: string,
    role: UserRole,
    createdAt: string,
    updateAt: string
}

export type CreateUserProps = {
    name: string,
    email: string,
    hashedPassword: string,
    role?: UserRole
}

export class User {
    private constructor(private props: UserProps)
    {}

    public static create(props: CreateUserProps): User
    {
        const now = new Date().toISOString();
        return new User({
            id: crypto.randomUUID().toString(),
            name: props.name,
            email: props.email,
            hashedPassword: props.hashedPassword,
            role: props.role ?? "USER",
            createdAt: now,
            updateAt: now
        });
    }

    public static with(props: UserProps): User
    {
        return new User(props);
    }

    public getId()
    {
        return this.props.id;
    }

    public getName()
    {
        return this.props.name;
    }

    public getEmail()
    {
        return this.props.email;
    }

    public getHashedPassword() {
        return this.props.hashedPassword;
    }

    public getRole(): UserRole
    {
        return this.props.role;
    }

    public isAdmin(): boolean
    {
        return this.props.role === "ADMIN";
    }

    public getcreatedAt()
    {
        return this.props.createdAt;
    }

    public getUpdateAt()
    {
        return this.props.updateAt;
    }

    public update(data: { name?: string; email?: string; password?: string }): void
    {
        if (data.name) this.props.name = data.name;
        if (data.email) this.props.email = data.email;
        if (data.password) this.props.hashedPassword = data.password;

        this.props.updateAt = new Date().toISOString();
    }

    public async validatePassword(plainPassword: string): Promise<boolean>
    {
        return await bcrypt.compare(plainPassword, this.props.hashedPassword);
    }
}
