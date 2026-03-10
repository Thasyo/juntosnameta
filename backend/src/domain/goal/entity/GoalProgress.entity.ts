export type GoalProgressProps = {
    id: string,
    goalID: string,
    savedAmount: number,
    createdAt: string,
    updatedAt: string
}

export type CreateGoalProgressProps = {
    goalID: string,
    savedAmount?: number
}

export class GoalProgress {
    private constructor(private readonly props: GoalProgressProps)
    {
        this.validate();
    }

    public static create(props: CreateGoalProgressProps): GoalProgress
    {
        return new GoalProgress({
            id: crypto.randomUUID().toString(),
            goalID: props.goalID,
            savedAmount: props.savedAmount ?? 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
    }

    public static with(props: GoalProgressProps): GoalProgress {
        return new GoalProgress(props);
    }

    public getId(): string
    {
        return this.props.id;
    }

    public getGoalID(): string
    {
        return this.props.goalID;
    }

    public getSavedAmount(): number
    {
        return this.props.savedAmount;
    }

    public getCreatedAt(): string
    {
        return this.props.createdAt;
    }

    public getUpdatedAt(): string
    {
        return this.props.updatedAt;
    }

    private validate(): void
    {

        if(!this.props.goalID || this.props.goalID.trim().length === 0)
        {
            throw new Error('É necessário vinculação com uma meta já criada!');
        }

        if(this.props.savedAmount < 0)
        {
            throw new Error('Valor inserido inválido! Não pode ser valor negativo.');
        }

    }

    public addAmount(value: number) {

        if (value <= 0) {
            throw new Error("Valor recebido inválido! Precisa ser maior que zero!");
        }

        this.props.savedAmount += value;
        this.props.updatedAt = new Date().toISOString();
    }

    public isCompleted(targetAmount: number): boolean {
        return this.props.savedAmount >= targetAmount;
    }

}