import type { PrismaClient } from "@prisma/client/extension";
import { Order, OrderStatus } from "../../../domain/order/entity/order.entity";
import { OrderGateway } from "../../../domain/order/gateway/order.gateway";

export class OrderRepository implements OrderGateway {

    private constructor(private readonly prismaClient: PrismaClient)
    {}

    public static create(prismaClient: PrismaClient): OrderRepository
    {
        return new OrderRepository(prismaClient);
    }

    public async create(order: Order): Promise<void>
    {
        await this.prismaClient.order.create({
            data: {
                id: order.getId(),
                userId: order.getUserId(),
                goalId: (order as any).props.goalId,
                totalAmount: order.getTotalAmount(),
                status: order.getStatus() as OrderStatus,
                stripeSessionId: order.getStripeSessionId(),
                items: {
                    create: order.getItems().map(item => ({
                        id: item.id,
                        description: item.description,
                        price: item.price
                    }))
                }
            }
        });
    }

    public async findByStripeSessionId(sessionId: string): Promise<Order | null>
    {
        const model = await this.prismaClient.order.findUnique({
            where: { stripeSessionId: sessionId },
            include: { items: true }
        });

        if (!model)
        {
            return null;   
        }

        return Order.with({
            id: model.id,
            userId: model.userId,
            goalId: model.goalId,
            status: model.status as OrderStatus,
            totalAmount: Number(model.totalAmount),
            stripeSessionId: model.stripeSessionId ?? undefined,
            currency: model.currency,
            paymentMethod: model.paymentMethod ?? undefined,
            items: model.items.map((item: any) => ({
                id: item.id,
                description: item.description,
                price: Number(item.price)
            })),
            createdAt: model.createdAt.toISOString(),
            updatedAt: model.updatedAt.toISOString(),
        });
    }

    public async findByGoalId(goalId: string): Promise<Order | null>
    {
        const model = await this.prismaClient.order.findFirst({
            where: { 
                goalId: goalId,
                status: OrderStatus.PAID
            },
            include: { items: true },
            orderBy: { createdAt: 'desc' }
        });

        if (!model)
        {
            return null;
        }

        return Order.with({
            id: model.id,
            userId: model.userId,
            goalId: model.goalId,
            status: model.status as OrderStatus,
            totalAmount: Number(model.totalAmount),
            stripeSessionId: model.stripeSessionId ?? undefined,
            currency: model.currency,
            paymentMethod: model.paymentMethod ?? undefined,
            items: model.items.map((item: any) => ({
                id: item.id,
                description: item.description,
                price: Number(item.price)
            })),
            createdAt: model.createdAt.toISOString(),
            updatedAt: model.updatedAt.toISOString(),
        });
    }

    public async updateStatus(id: string, status: OrderStatus): Promise<void>
    {
        await this.prismaClient.order.update({
            where: { id },
            data: { status: status as OrderStatus }
        });
    }

    public async findById(id: string): Promise<Order | null>
    {
        const model = await this.prismaClient.order.findUnique({
            where: { id }
        });

        if (!model)
        {
            return null;   
        }

        return Order.with({
            id: model.id,
            userId: model.userId,
            goalId: model.goalId,
            status: model.status as OrderStatus,
            totalAmount: Number(model.totalAmount),
            stripeSessionId: model.stripeSessionId ?? undefined,
            currency: model.currency,
            paymentMethod: model.paymentMethod ?? undefined,
            items: model.items.map((item: any) => ({
                id: item.id,
                description: item.description,
                price: Number(item.price)
            })),
            createdAt: model.createdAt.toISOString(),
            updatedAt: model.updatedAt.toISOString(),
        });
    }
}