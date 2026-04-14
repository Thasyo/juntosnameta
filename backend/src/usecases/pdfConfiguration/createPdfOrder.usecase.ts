import { PdfConfiguration, CreatePdfConfigurationProps } from "../../domain/pdfConfiguration/entity/pdfConfiguration.entity";
import { Order } from "../../domain/order/entity/order.entity";
import type { PdfConfigurationGateway } from "../../domain/pdfConfiguration/gateway/pdfConfiguration.gateway";
import type { OrderGateway } from "../../domain/order/gateway/order.gateway";
import type { PaymentGateway } from "../../domain/payment/gateway/payment.gateway";
import type { UseCase } from "../usecase";

export type CreatePdfOrderInputDto = CreatePdfConfigurationProps & {
    userId: string;
};

export type CreatePdfOrderOutputDto = {
    client_secret: string;
    checkoutUrl: string;
};

export class CreatePdfOrderUseCase implements UseCase<CreatePdfOrderInputDto, CreatePdfOrderOutputDto>
{
    private constructor(
        private readonly pdfConfigGateway: PdfConfigurationGateway,
        private readonly orderGateway: OrderGateway,
        private readonly paymentGateway: PaymentGateway
    ) {}

    public static create(
        pdfConfigGateway: PdfConfigurationGateway,
        orderGateway: OrderGateway,
        paymentGateway: PaymentGateway
    ): CreatePdfOrderUseCase
    {
        return new CreatePdfOrderUseCase(pdfConfigGateway, orderGateway, paymentGateway);
    }

    public async execute(input: CreatePdfOrderInputDto): Promise<CreatePdfOrderOutputDto>
    {
        let pdfConfig = await this.pdfConfigGateway.findByGoalId(input.goalId);

        if (!pdfConfig) {
            pdfConfig = PdfConfiguration.create(input);
        } else {
            pdfConfig.update(input);
        }

        await this.pdfConfigGateway.save(pdfConfig);

        const order = Order.create({
            userId: input.userId,
            goalId: input.goalId,
            items: pdfConfig.getPriceBreakdown() 
        });

        const { sessionId, checkoutUrl, client_secret } = await this.paymentGateway.createCheckoutSession(order);

        order.setStripeSessionId(sessionId);
        await this.orderGateway.create(order);

        return {
            client_secret,
            checkoutUrl 
        };
    }
}