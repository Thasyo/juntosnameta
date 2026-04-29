export type SubscriptionPlan = "PRO" | "PREMIUM";
export type SubscriptionStatus = "ACTIVE" | "CANCELLED" | "PAST_DUE" | "INACTIVE";

export type SubscriptionProps = {
    id: string;
    userId: string;
    planType: SubscriptionPlan;
    status: SubscriptionStatus;
    stripeSubscriptionId?: string | undefined;
    stripeCustomerId?: string | undefined;
    currentPeriodStart?: string | undefined;
    currentPeriodEnd?: string | undefined;
    cancelledAt?: string | undefined;
    createdAt: string;
    updatedAt: string;
};

export type CreateSubscriptionProps = {
    userId: string;
    planType: SubscriptionPlan;
    stripeSubscriptionId?: string | undefined;
    stripeCustomerId?: string | undefined;
    currentPeriodStart?: string | undefined;
    currentPeriodEnd?: string | undefined;
};

export const PLAN_PRICES: Record<SubscriptionPlan, number> = {
    PRO: 19.99,
    PREMIUM: 29.99,
};

export class Subscription {
    private constructor(private props: SubscriptionProps) {}

    public static create(props: CreateSubscriptionProps): Subscription
    {
        return new Subscription({
            id: crypto.randomUUID().toString(),
            userId: props.userId,
            planType: props.planType,
            status: "ACTIVE",
            ...(props.stripeSubscriptionId !== undefined && { stripeSubscriptionId: props.stripeSubscriptionId }),
            ...(props.stripeCustomerId !== undefined && { stripeCustomerId: props.stripeCustomerId }),
            ...(props.currentPeriodStart !== undefined && { currentPeriodStart: props.currentPeriodStart }),
            ...(props.currentPeriodEnd !== undefined && { currentPeriodEnd: props.currentPeriodEnd }),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
    }

    public static with(props: SubscriptionProps): Subscription
    {
        return new Subscription(props);
    }

    public getId() { return this.props.id; }
    public getUserId() { return this.props.userId; }
    public getPlanType() { return this.props.planType; }
    public getStatus() { return this.props.status; }
    public getStripeSubscriptionId() { return this.props.stripeSubscriptionId; }
    public getStripeCustomerId() { return this.props.stripeCustomerId; }
    public getCurrentPeriodStart() { return this.props.currentPeriodStart; }
    public getCurrentPeriodEnd() { return this.props.currentPeriodEnd; }
    public getCancelledAt() { return this.props.cancelledAt; }
    public getCreatedAt() { return this.props.createdAt; }
    public getUpdatedAt() { return this.props.updatedAt; }

    public isActive(): boolean
    {
        return this.props.status === "ACTIVE";
    }

    public getPrice(): number
    {
        return PLAN_PRICES[this.props.planType];
    }

    public activate(
        stripeSubscriptionId: string,
        stripeCustomerId: string,
        periodStart: string,
        periodEnd: string,
        planType?: SubscriptionPlan
    ): void
    {
        this.props.stripeSubscriptionId = stripeSubscriptionId;
        this.props.stripeCustomerId = stripeCustomerId;
        this.props.currentPeriodStart = periodStart;
        this.props.currentPeriodEnd = periodEnd;
        this.props.status = "ACTIVE";
        if (planType) this.props.planType = planType;
        this.props.cancelledAt = undefined;
        this.props.updatedAt = new Date().toISOString();
    }

    public cancel(): void
    {
        this.props.status = "CANCELLED";
        this.props.cancelledAt = new Date().toISOString();
        this.props.updatedAt = new Date().toISOString();
    }

    public markAsPastDue(): void
    {
        this.props.status = "PAST_DUE";
        this.props.updatedAt = new Date().toISOString();
    }

    public renewPeriod(periodStart: string, periodEnd: string): void
    {
        this.props.currentPeriodStart = periodStart;
        this.props.currentPeriodEnd = periodEnd;
        this.props.status = "ACTIVE";
        this.props.updatedAt = new Date().toISOString();
    }
}
