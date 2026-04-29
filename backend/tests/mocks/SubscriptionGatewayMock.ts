import { Subscription, SubscriptionPlan, SubscriptionStatus } from "../../src/domain/subscription/entity/Subscription.entity";
import type { SubscriptionGateway } from "../../src/domain/subscription/gateway/subscription.gateway";

export class SubscriptionGatewayMock implements SubscriptionGateway {
    public saveCalled = false;
    public updateCalled = false;
    public savedSubscription: Subscription | null = null;
    public subscriptionToReturn: Subscription | null = null;
    public findByUserIdReturnNull = false;
    public findByStripeIdReturnNull = false;

    async save(subscription: Subscription): Promise<void> {
        this.saveCalled = true;
        this.savedSubscription = subscription;
    }

    async update(subscription: Subscription): Promise<void> {
        this.updateCalled = true;
        this.savedSubscription = subscription;
    }

    async findByUserId(_userId: string): Promise<Subscription | null> {
        if (this.findByUserIdReturnNull) return null;
        return this.subscriptionToReturn;
    }

    async findByStripeSubscriptionId(_stripeId: string): Promise<Subscription | null> {
        if (this.findByStripeIdReturnNull) return null;
        return this.subscriptionToReturn;
    }

    async updateStatus(_id: string, _status: SubscriptionStatus): Promise<void> {}

    async findAll(): Promise<Subscription[]> {
        return this.subscriptionToReturn ? [this.subscriptionToReturn] : [];
    }
}
