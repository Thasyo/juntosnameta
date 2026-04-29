import { describe, it, expect, beforeEach } from "@jest/globals";
import { ConfirmSubscriptionPaymentUseCase } from "../../../src/usecases/subscription/ConfirmSubscriptionPayment.usecase";
import { SubscriptionGatewayMock } from "../../mocks/SubscriptionGatewayMock";
import { Subscription } from "../../../src/domain/subscription/entity/Subscription.entity";

describe("ConfirmSubscriptionPaymentUseCase", () => {
    let useCase: ConfirmSubscriptionPaymentUseCase;
    let subscriptionGateway: SubscriptionGatewayMock;

    const baseInput = {
        stripeSubscriptionId: "sub_stripe_123",
        stripeCustomerId: "cus_stripe_456",
        userId: "user-123",
        plan: "PRO" as const,
        currentPeriodStart: new Date().toISOString(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    };

    beforeEach(() => {
        subscriptionGateway = new SubscriptionGatewayMock();
        useCase = ConfirmSubscriptionPaymentUseCase.create(subscriptionGateway);
    });

    it("should create new subscription when user has none", async () => {
        subscriptionGateway.findByUserIdReturnNull = true;

        const result = await useCase.execute(baseInput);

        expect(result.success).toBe(true);
        expect(subscriptionGateway.saveCalled).toBe(true);
        expect(subscriptionGateway.savedSubscription).not.toBeNull();
        expect(subscriptionGateway.savedSubscription?.getPlanType()).toBe("PRO");
        expect(subscriptionGateway.savedSubscription?.getStatus()).toBe("ACTIVE");
    });

    it("should update existing subscription when user already has one", async () => {
        const existing = Subscription.create({ userId: "user-123", planType: "PRO" });
        subscriptionGateway.subscriptionToReturn = existing;

        const result = await useCase.execute(baseInput);

        expect(result.success).toBe(true);
        expect(subscriptionGateway.updateCalled).toBe(true);
        expect(subscriptionGateway.saveCalled).toBe(false);
    });

    it("should set stripeSubscriptionId on saved subscription", async () => {
        subscriptionGateway.findByUserIdReturnNull = true;

        await useCase.execute(baseInput);

        expect(subscriptionGateway.savedSubscription?.getStripeSubscriptionId()).toBe("sub_stripe_123");
        expect(subscriptionGateway.savedSubscription?.getStripeCustomerId()).toBe("cus_stripe_456");
    });
});
