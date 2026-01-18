export type UserProps = {
    id: string,
    name: string,
    email: string,
    password: string,
    createdAt: string,
    updateAt: string
}

export class User {
    private constructor(private props: UserProps)
    {}

    public static create(props: UserProps): User
    {
        return new User({
            id: crypto.randomUUID().toString(),
            name: props.name,
            email: props.email,
            password: props.password,
            createdAt: props.createdAt,
            updateAt: props.updateAt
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

    public getPassword()
    {
        return this.props.password;
    }

    public getcreatedAt()
    {
        return this.props.createdAt;
    }

    public getUpdateAt()
    {
        return this.props.updateAt;
    }
}