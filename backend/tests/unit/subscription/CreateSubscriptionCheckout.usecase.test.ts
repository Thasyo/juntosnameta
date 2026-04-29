import { describe, it, expect, beforeEach } from "@jest/globals";
import { CreateSubscriptionCheckoutUseCase } from "../../../src/usecases/subscription/CreateSubscriptionCheckout.usecase";
import { SubscriptionPaymentGatewayMock } from "../../mocks/SubscriptionPaymentGatewayMock";

describe("CreateSubscriptionCheckoutUseCase", () => {
    let useCase: CreateSubscriptionCheckoutUseCase;
    let paymentGateway: SubscriptionPaymentGatewayMock;

    beforeEach(() => {
        paymentGateway = new SubscriptionPaymentGatewayMock();
        useCase = CreateSubscriptionCheckoutUseCase.create(paymentGateway);
    });

    it("should return checkoutUrl and client_secret for PRO plan", async () => {
        const result = await useCase.execute({ userId: "user-123", plan: "PRO" });

        expect(result.checkoutUrl).toBe("https://checkout.stripe.com/pay/cs_test_subscription_123");
        expect(result.client_secret).toBe("pi_test_secret_abc");
        expect(paymentGateway.createSessionCalled).toBe(true);
    });

    it("should return checkoutUrl and client_secret for PREMIUM plan", async () => {
        const result = await useCase.execute({ userId: "user-456", plan: "PREMIUM" });

        expect(result.checkoutUrl).toBeDefined();
        expect(result.client_secret).toBeDefined();
        expect(paymentGateway.createSessionCalled).toBe(true);
    });
});
