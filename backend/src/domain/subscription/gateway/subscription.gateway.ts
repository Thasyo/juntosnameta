import { Subscription, SubscriptionStatus } from "../entity/Subscription.entity";

export interface SubscriptionGateway {
    save(subscription: Subscription): Promise<void>;
    update(subscription: Subscription): Promise<void>;
    findByUserId(userId: string): Promise<Subscription | null>;
    findByStripeSubscriptionId(stripeSubscriptionId: string): Promise<Subscription | null>;
    updateStatus(id: string, status: SubscriptionStatus): Promise<void>;
    findAll(): Promise<Subscription[]>;
}
