import { describe, it, expect, beforeEach } from "@jest/globals";
import { CancelSubscriptionUseCase } from "../../../src/usecases/subscription/CancelSubscription.usecase";
import { SubscriptionGatewayMock } from "../../mocks/SubscriptionGatewayMock";
import { SubscriptionPaymentGatewayMock } from "../../mocks/SubscriptionPaymentGatewayMock";
import { Subscription } from "../../../src/domain/subscription/entity/Subscription.entity";

describe("CancelSubscriptionUseCase", () => {
    let useCase: CancelSubscriptionUseCase;
    let subscriptionGateway: SubscriptionGatewayMock;
    let paymentGateway: SubscriptionPaymentGatewayMock;

    beforeEach(() => {
        subscriptionGateway = new SubscriptionGatewayMock();
        paymentGateway = new SubscriptionPaymentGatewayMock();
        useCase = CancelSubscriptionUseCase.create(subscriptionGateway, paymentGateway);
    });

    it("should cancel an active subscription", async () => {
        const active = Subscription.with({
            id: "sub-123",
            userId: "user-123",
            planType: "PRO",
            status: "ACTIVE",
            stripeSubscriptionId: "sub_stripe_abc",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
        subscriptionGateway.subscriptionToReturn = active;

        const result = await useCase.execute({ userId: "user-123" });

        expect(result.success).toBe(true);
        expect(paymentGateway.cancelCalled).toBe(true);
        expect(paymentGateway.cancelledSubscriptionId).toBe("sub_stripe_abc");
        expect(subscriptionGateway.updateCalled).toBe(true);
        expect(subscriptionGateway.savedSubscription?.getStatus()).toBe("CANCELLED");
    });

    it("should throw error when user has no subscription", async () => {
        subscriptionGateway.findByUserIdReturnNull = true;

        await expect(useCase.execute({ userId: "user-123" }))
            .rejects
            .toThrow("Nenhuma assinatura encontrada");
    });

    it("should throw error when subscription is already cancelled", async () => {
        const cancelled = Subscription.with({
            id: "sub-456",
            userId: "user-123",
            planType: "PRO",
            status: "CANCELLED",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
        subscriptionGateway.subscriptionToReturn = cancelled;

        await expect(useCase.execute({ userId: "user-123" }))
            .rejects
            .toThrow("já está cancelada");
    });

    it("should not call stripe cancel when subscription has no stripeSubscriptionId", async () => {
        const noStripe = Subscription.with({
            id: "sub-789",
            userId: "user-123",
            planType: "PREMIUM",
            status: "ACTIVE",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
        subscriptionGateway.subscriptionToReturn = noStripe;

        await useCase.execute({ userId: "user-123" });

        expect(paymentGateway.cancelCalled).toBe(false);
        expect(subscriptionGateway.updateCalled).toBe(true);
    });
});
