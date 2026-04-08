export enum OrderStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED',
  FAILED = 'FAILED'
}

export type OrderItemProps = {
    id: string;
    description: string;
    price: number;
}

export type OrderProps = {
    id: string;
    userId: string;
    goalId: string;
    stripeSessionId?: string;
    status: OrderStatus;
    totalAmount: number;
    currency: string;
    paymentMethod?: string;
    items: OrderItemProps[];
    createdAt: string;
    updatedAt: string;
}

export type CreateOrderProps = {
    userId: string;
    goalId: string;
    items: { description: string; price: number }[];
    stripeSessionId?: string;
}

export class Order 
{
    private constructor(private props: OrderProps)
    {}

    public static create(props: CreateOrderProps): Order
    {
        const id = crypto.randomUUID().toString();
        const totalAmount = props.items.reduce((sum, item) => sum + item.price, 0);

        return new Order({
            id,
            userId: props.userId,
            goalId: props.goalId,
            status: OrderStatus.PENDING,
            totalAmount: parseFloat(totalAmount.toFixed(2)),
            currency: "BRL",
            stripeSessionId: props.stripeSessionId ?? '',
            items: props.items.map(item => ({
                id: crypto.randomUUID().toString(),
                description: item.description,
                price: item.price
            })),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
    }

    public static with(props: OrderProps): Order {
        return new Order(props);
    }

    public getId()
    { 
        return this.props.id;
    }

    public getUserId()
    { 
        return this.props.userId;
    }

    public getStatus()
    { 
        return this.props.status;
    }

    public getTotalAmount()
    {
        return this.props.totalAmount; 
    }

    public getItems()
    { 
        return this.props.items;
    }

    public getStripeSessionId()
    { 
        return this.props.stripeSessionId; 
    }

    public getGoalId()
    {
        return this.props.goalId;
    }

    public markAsPaid(paymentMethod: string): void
    {
        if (this.props.status !== OrderStatus.PENDING)
        {
            throw new Error("Apenas pedidos pendentes podem ser marcados como pagos.");
        }

        this.props.status = OrderStatus.PAID;
        this.props.paymentMethod = paymentMethod;
        this.props.updatedAt = new Date().toISOString();
    }

    public markAsFailed(): void
    {
        this.props.status = OrderStatus.FAILED;
        this.props.updatedAt = new Date().toISOString();
    }

    public setStripeSessionId(sessionId: string): void
    {
        this.props.stripeSessionId = sessionId;
        this.props.updatedAt = new Date().toISOString();
    }
}