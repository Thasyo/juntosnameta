export type GoalProgressProps = {
    id: string,
    goalId: string,
    savedAmount: number,
    createdAt: string,
    updatedAt: string
}

export type CreateGoalProgressProps = {
    goalId: string,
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
            goalId: props.goalId,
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

    public getGoalId(): string
    {
        return this.props.goalId;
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

        if(!this.props.goalId || this.props.goalId.trim().length === 0)
        {
            throw new Error('É necessário vinculação com uma meta já criada!');
        }

        if(this.props.savedAmount < 0)
        {
            throw new Error('Valor inserido inválido! Não pode ser valor negativo.');
        }

    }

    public addAmount(value: number) {

        if (Number(value) <= 0) 
        {
            throw new Error("Valor recebido inválido! Precisa ser maior que zero!");
        }

        const newValue = Number(this.props.savedAmount) + Number(value);

        this.props.savedAmount = newValue;
        this.props.updatedAt = new Date().toISOString();
    }

    public withdrawAmount(value: number) {

        if (Number(value) <= 0) 
        {
            throw new Error("Valor recebido inválido! Precisa ser maior que zero!");
        }

        const newValue = Number(this.props.savedAmount) - Number(value);

        if(newValue < 0)
        {
            throw new Error("Valor retirado ultrapassa quantia guardada.");
        }

        this.props.savedAmount = newValue;
        this.props.updatedAt = new Date().toISOString();
    }

    public isCompleted(targetAmount: number): boolean {
        return this.props.savedAmount >= targetAmount;
    }

}