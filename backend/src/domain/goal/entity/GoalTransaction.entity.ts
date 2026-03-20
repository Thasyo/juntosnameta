export enum TransactionType {
    DEPOSIT = 'DEPOSIT',
    WITHDRAW = 'WITHDRAW'
}

export type GoalTransactionProps = {
    id: string,
    goalId: string,
    amount: number,
    type: string,
    createdAt: string
}

export type CreateGoalTransactionProps = {
    goalId: string,
    amount: number,
    type?: TransactionType
}

export class GoalTransaction {

    private constructor(private readonly props: GoalTransactionProps)
    {
        this.validate();
    }

    public static create(props: CreateGoalTransactionProps): GoalTransaction
    {
        return new GoalTransaction({
            id: crypto.randomUUID().toString(),
            goalId: props.goalId,
            amount: props.amount,
            type: props.type ?? TransactionType.DEPOSIT,
            createdAt: new Date().toISOString()
        });
    }

    public static with(props: GoalTransactionProps): GoalTransaction
    {
        return new GoalTransaction(props);
    }

    public getId(): string
    {
        return this.props.id;
    }

    public getGoalId(): string
    {
        return this.props.goalId;
    }

    public getAmount(): number 
    {
        return this.props.amount;
    }

    public getType(): string
    {
        return this.props.type;
    }

    public getCreatedAt(): string
    {
        return this.props.createdAt;
    }

    private validate(): void
    {
        if(!this.props.goalId || this.props.goalId.trim().length === 0)
        {
            throw new Error('É necessário vinculação com uma meta para que haja uma transação!');
        }

        if(this.props.amount < 0)
        {
            throw new Error('Valor inválido! Não pode ser valor negativo.');
        }
    }

    public markAsWithdraw(): void
    {
        this.props.type = TransactionType.WITHDRAW;
    }

}