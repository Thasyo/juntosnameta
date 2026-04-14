import { Order } from "../../order/entity/order.entity";

export interface PaymentSessionResponse {
    sessionId: string;
    client_secret: string;
    checkoutUrl: string;
}

export interface PaymentGateway {
    createCheckoutSession(order: Order): Promise<PaymentSessionResponse>;
}