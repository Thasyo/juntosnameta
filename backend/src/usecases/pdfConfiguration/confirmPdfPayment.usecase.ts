import { OrderStatus } from "../../domain/order/entity/order.entity";
import type { OrderGateway } from "../../domain/order/gateway/order.gateway";
import type { UseCase } from "../usecase";

export type ConfirmPdfPaymentInputDto = {
    stripeSessionId: string;
    paymentMethod: string;
};

export type ConfirmPdfPaymentOutputDto = {
    orderId: string;
    status: string;
};

export class ConfirmPdfPaymentUseCase implements UseCase<ConfirmPdfPaymentInputDto, ConfirmPdfPaymentOutputDto>
{
    private constructor(
        private readonly orderGateway: OrderGateway
    ){}

    public static create(orderGateway: OrderGateway): ConfirmPdfPaymentUseCase
    {
        return new ConfirmPdfPaymentUseCase(orderGateway);
    }

    public async execute(input: ConfirmPdfPaymentInputDto): Promise<ConfirmPdfPaymentOutputDto> 
    {
        const orderData = await this.orderGateway.findByStripeSessionId(input.stripeSessionId);

        if (!orderData)
        {
            throw new Error("Pedido não encontrado para esta sessão de pagamento.");
        }

        const order = orderData; 

        order.markAsPaid(input.paymentMethod);

        await this.orderGateway.updateStatus(order.getId(), OrderStatus.PAID);

        return {
            orderId: order.getId(),
            status: order.getStatus()
        };
    }
}