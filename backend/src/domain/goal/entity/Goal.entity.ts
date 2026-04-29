export type ChallengeType =
    | "CLASSICO"
    | "CRESCENTE"
    | "DECRESCENTE"
    | "IMPAR"
    | "PAR"
    | "FIXO"
    | "FIBONACCI"
    | "ALEATORIO";

export type GoalProps = {
    id: string,
    title: string,
    description: string,
    targetAmount: number,
    deadline: string,
    userID: string,
    challengeType: ChallengeType,
    maxBlockValue?: number | undefined,
    createdAt: string,
    updatedAt: string
}

export type CreateGoalProps = {
    title: string,
    description: string,
    targetAmount: number,
    deadline: string,
    userID: string,
    challengeType?: ChallengeType | undefined,
    maxBlockValue?: number | undefined
}

export class Goal {

    private constructor(private readonly props: GoalProps)
    {
        this.validate();
    }

    public static create(props: CreateGoalProps): Goal
    {
        return new Goal({
            id: crypto.randomUUID().toString(),
            title: props.title,
            description: props.description,
            targetAmount: props.targetAmount,
            deadline: props.deadline,
            userID: props.userID,
            challengeType: props.challengeType ?? "CLASSICO",
            ...(props.maxBlockValue !== undefined && { maxBlockValue: props.maxBlockValue }),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
    }

    public static with(props: GoalProps): Goal
    {
        return new Goal(props);
    }

    public getId(): string { return this.props.id; }
    public getTitle(): string { return this.props.title; }
    public getDescription(): string { return this.props.description; }
    public getTargetAmount(): number { return this.props.targetAmount; }
    public getDeadline(): string { return this.props.deadline; }
    public getUserID(): string { return this.props.userID; }
    public getChallengeType(): ChallengeType { return this.props.challengeType; }
    public getMaxBlockValue(): number | undefined { return this.props.maxBlockValue; }
    public getCreatedAt(): string { return this.props.createdAt; }
    public getUpdatedAt(): string { return this.props.updatedAt; }

    private validate(): void
    {
        if (!this.props.title || this.props.title.trim().length === 0)
            throw new Error('O título não pode ser vazio!');

        if (this.props.title.length > 100)
            throw new Error("Título muito longo");

        if (!this.props.description || this.props.description.trim().length === 0)
            throw new Error('A descrição não pode ser vazia!');

        if (this.props.targetAmount <= 0)
            throw new Error('Sua meta financeira precisa ser maior que zero!');

        if (!this.props.deadline || isNaN(Date.parse(this.props.deadline)))
            throw new Error("Prazo de conclusão da meta inserido é inválido!");

        if (this.props.challengeType !== "CLASSICO") {
            if (!this.props.maxBlockValue || this.props.maxBlockValue <= 0)
                throw new Error("O valor máximo do bloco precisa ser maior que zero para esse tipo de caixinha.");
        }
    }

    public calculateProgress(savedAmount: number): number {
        const progress = (savedAmount / this.props.targetAmount) * 100;
        return Number(Math.min(progress, 100).toFixed(2));
    }

    public isCompleted(savedAmount: number): boolean {
        return savedAmount >= this.props.targetAmount;
    }
}
