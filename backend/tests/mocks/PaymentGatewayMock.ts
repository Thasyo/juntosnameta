import { Order } from "../../src/domain/order/entity/order.entity";
import type { PaymentGateway, PaymentSessionResponse } from "../../src/domain/payment/gateway/payment.gateway";

export class PaymentGatewayMock implements PaymentGateway {
    public createCheckoutSessionCalled = false;
    public createCheckoutSessionCalledWith: Order | null = null;

    public sessionToReturn: PaymentSessionResponse = {
        sessionId: 'cs_test_session123',
        client_secret: 'pi_test_secret123',
        checkoutUrl: 'https://checkout.stripe.com/pay/test'
    };

    async createCheckoutSession(order: Order): Promise<PaymentSessionResponse> {
        this.createCheckoutSessionCalled = true;
        this.createCheckoutSessionCalledWith = order;
        return this.sessionToReturn;
    }
}
