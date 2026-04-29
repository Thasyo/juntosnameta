import type { PrismaClient } from "@prisma/client/extension";
import { Subscription, SubscriptionPlan, SubscriptionStatus } from "../../../domain/subscription/entity/Subscription.entity";
import type { SubscriptionGateway } from "../../../domain/subscription/gateway/subscription.gateway";

export class SubscriptionRepository implements SubscriptionGateway
{
    private constructor(private readonly prismaClient: PrismaClient) {}

    public static create(prismaClient: PrismaClient): SubscriptionRepository
    {
        return new SubscriptionRepository(prismaClient);
    }

    private toEntity(model: any): Subscription
    {
        return Subscription.with({
            id: model.id,
            userId: model.userId,
            planType: model.planType as SubscriptionPlan,
            status: model.status as SubscriptionStatus,
            stripeSubscriptionId: model.stripeSubscriptionId ?? undefined,
            stripeCustomerId: model.stripeCustomerId ?? undefined,
            currentPeriodStart: model.currentPeriodStart?.toISOString(),
            currentPeriodEnd: model.currentPeriodEnd?.toISOString(),
            cancelledAt: model.cancelledAt?.toISOString(),
            createdAt: model.createdAt.toISOString(),
            updatedAt: model.updatedAt.toISOString(),
        });
    }

    public async save(subscription: Subscription): Promise<void>
    {
        await this.prismaClient.subscription.upsert({
            where: { userId: subscription.getUserId() },
            create: {
                id: subscription.getId(),
                userId: subscription.getUserId(),
                planType: subscription.getPlanType(),
                status: subscription.getStatus(),
                stripeSubscriptionId: subscription.getStripeSubscriptionId(),
                stripeCustomerId: subscription.getStripeCustomerId(),
                currentPeriodStart: subscription.getCurrentPeriodStart() ? new Date(subscription.getCurrentPeriodStart()!) : null,
                currentPeriodEnd: subscription.getCurrentPeriodEnd() ? new Date(subscription.getCurrentPeriodEnd()!) : null,
            },
            update: {
                planType: subscription.getPlanType(),
                status: subscription.getStatus(),
                stripeSubscriptionId: subscription.getStripeSubscriptionId(),
                stripeCustomerId: subscription.getStripeCustomerId(),
                currentPeriodStart: subscription.getCurrentPeriodStart() ? new Date(subscription.getCurrentPeriodStart()!) : null,
                currentPeriodEnd: subscription.getCurrentPeriodEnd() ? new Date(subscription.getCurrentPeriodEnd()!) : null,
                cancelledAt: subscription.getCancelledAt() ? new Date(subscription.getCancelledAt()!) : null,
            }
        });
    }

    public async update(subscription: Subscription): Promise<void>
    {
        await this.prismaClient.subscription.update({
            where: { id: subscription.getId() },
            data: {
                planType: subscription.getPlanType(),
                status: subscription.getStatus(),
                stripeSubscriptionId: subscription.getStripeSubscriptionId(),
                stripeCustomerId: subscription.getStripeCustomerId(),
                currentPeriodStart: subscription.getCurrentPeriodStart() ? new Date(subscription.getCurrentPeriodStart()!) : null,
                currentPeriodEnd: subscription.getCurrentPeriodEnd() ? new Date(subscription.getCurrentPeriodEnd()!) : null,
                cancelledAt: subscription.getCancelledAt() ? new Date(subscription.getCancelledAt()!) : null,
                updatedAt: new Date(),
            }
        });
    }

    public async findByUserId(userId: string): Promise<Subscription | null>
    {
        const model = await this.prismaClient.subscription.findUnique({ where: { userId } });
        return model ? this.toEntity(model) : null;
    }

    public async findByStripeSubscriptionId(stripeSubscriptionId: string): Promise<Subscription | null>
    {
        const model = await this.prismaClient.subscription.findUnique({ where: { stripeSubscriptionId } });
        return model ? this.toEntity(model) : null;
    }

    public async updateStatus(id: string, status: SubscriptionStatus): Promise<void>
    {
        await this.prismaClient.subscription.update({
            where: { id },
            data: { status, updatedAt: new Date() }
        });
    }

    public async findAll(): Promise<Subscription[]>
    {
        const records = await this.prismaClient.subscription.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return records.map((r: any) => this.toEntity(r));
    }
}
