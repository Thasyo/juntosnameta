import { describe, expect, it, beforeEach } from '@jest/globals';
import { ConfirmPdfPaymentUseCase } from '../../../src/usecases/pdfConfiguration/confirmPdfPayment.usecase';
import { OrderGatewayMock } from '../../mocks/OrderGatewayMock';
import { Order, OrderStatus } from '../../../src/domain/order/entity/order.entity';

const makePendingOrder = () => Order.with({
    id: 'order-123',
    userId: 'user-123',
    goalId: 'goal-123',
    stripeSessionId: 'cs_test_session123',
    status: OrderStatus.PENDING,
    totalAmount: 4.99,
    currency: 'BRL',
    items: [{ id: 'item-1', description: 'PDF Base', price: 4.99 }],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
});

describe('ConfirmPdfPaymentUseCase', () => {
    let orderGateway: OrderGatewayMock;
    let useCase: ConfirmPdfPaymentUseCase;

    beforeEach(() => {
        orderGateway = new OrderGatewayMock();
        useCase = ConfirmPdfPaymentUseCase.create(orderGateway);
        orderGateway.orderToReturnBySession = makePendingOrder();
    });

    describe('execute()', () => {
        it('should return the order id and PAID status on a valid session', async () => {
            const result = await useCase.execute({
                stripeSessionId: 'cs_test_session123',
                paymentMethod: 'card'
            });

            expect(result.orderId).toBe('order-123');
            expect(result.status).toBe(OrderStatus.PAID);
        });

        it('should call orderGateway.updateStatus with PAID', async () => {
            await useCase.execute({
                stripeSessionId: 'cs_test_session123',
                paymentMethod: 'card'
            });

            expect(orderGateway.updateStatusCalled).toBe(true);
            expect(orderGateway.updateStatusCalledWith?.status).toBe(OrderStatus.PAID);
            expect(orderGateway.updateStatusCalledWith?.id).toBe('order-123');
        });

        it('should throw when the stripe session is not found', async () => {
            orderGateway.orderToReturnBySession = null;

            await expect(
                useCase.execute({ stripeSessionId: 'invalid-session', paymentMethod: 'card' })
            ).rejects.toThrow('Pedido não encontrado para esta sessão de pagamento.');
        });

        it('should throw when the order is already PAID (duplicate webhook)', async () => {
            orderGateway.orderToReturnBySession = Order.with({
                id: 'order-123',
                userId: 'user-123',
                goalId: 'goal-123',
                stripeSessionId: 'cs_test_session123',
                status: OrderStatus.PAID,
                totalAmount: 4.99,
                currency: 'BRL',
                items: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });

            await expect(
                useCase.execute({ stripeSessionId: 'cs_test_session123', paymentMethod: 'card' })
            ).rejects.toThrow('Apenas pedidos pendentes podem ser marcados como pagos.');
        });
    });
});
