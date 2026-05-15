import { describe, expect, it, beforeEach, jest } from '@jest/globals';
import type { Request, Response } from 'express';

// Mock do módulo Stripe — deve vir antes de qualquer import que use Stripe
jest.mock('stripe');
import Stripe from 'stripe';

import { StripeWebhookRoute } from '../../../src/infra/api/express/routes/payment/stripeWebhook.express.route';
import { ConfirmPdfPaymentUseCase } from '../../../src/usecases/pdfConfiguration/confirmPdfPayment.usecase';
import { ConfirmSubscriptionPaymentUseCase } from '../../../src/usecases/subscription/ConfirmSubscriptionPayment.usecase';
import { OrderGatewayMock } from '../../mocks/OrderGatewayMock';
import { SubscriptionGatewayMock } from '../../mocks/SubscriptionGatewayMock';
import { Order, OrderStatus } from '../../../src/domain/order/entity/order.entity';

// --- helpers ---

const mockRes = () => {
    const res = {} as Response;
    (res as any).status = jest.fn().mockReturnValue(res);
    (res as any).json   = jest.fn().mockReturnValue(res);
    (res as any).send   = jest.fn().mockReturnValue(res);
    return res;
};

const mockReq = (overrides: Partial<Request> = {}): Request =>
    ({
        headers: {},
        body: Buffer.from(JSON.stringify({ type: 'checkout.session.completed' })),
        ...overrides,
    } as unknown as Request);

const makeOrder = (): Order =>
    Order.with({
        id: 'order-1',
        userId: 'user-1',
        goalId: 'goal-1',
        stripeSessionId: 'cs_test_123',
        status: OrderStatus.PENDING,
        totalAmount: 29.90,
        currency: 'BRL',
        items: [{ id: 'item-1', description: 'PDF Premium', price: 29.90 }],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    });

// --- setup ---

const MockStripeClass = Stripe as jest.MockedClass<typeof Stripe>;
let mockConstructEvent: jest.Mock;

let orderGateway: OrderGatewayMock;
let subscriptionGateway: SubscriptionGatewayMock;
let confirmPdfPayment: ConfirmPdfPaymentUseCase;
let confirmSubscriptionPayment: ConfirmSubscriptionPaymentUseCase;
let handler: (req: Request, res: Response) => Promise<void>;

beforeEach(() => {
    mockConstructEvent = jest.fn();
    MockStripeClass.mockImplementation(() => ({
        webhooks: { constructEvent: mockConstructEvent }
    } as any));

    orderGateway = new OrderGatewayMock();
    subscriptionGateway = new SubscriptionGatewayMock();
    confirmPdfPayment = ConfirmPdfPaymentUseCase.create(orderGateway);
    confirmSubscriptionPayment = ConfirmSubscriptionPaymentUseCase.create(subscriptionGateway);

    const route = StripeWebhookRoute.create(
        confirmPdfPayment,
        confirmSubscriptionPayment,
        'sk_test_fake',
        'whsec_fake'
    );
    handler = route.getHandler() as any;
});

// --- testes ---

describe('StripeWebhookRoute — validação de assinatura', () => {
    it('deve retornar 400 quando o header stripe-signature está ausente', async () => {
        const req = mockReq({ headers: {} });
        const res = mockRes();

        await handler(req, res);

        expect((res as any).status).toHaveBeenCalledWith(400);
        expect((res as any).json).toHaveBeenCalledWith(
            expect.objectContaining({ error: 'Assinatura Stripe ausente' })
        );
    });

    it('deve retornar 400 quando a assinatura é inválida', async () => {
        mockConstructEvent.mockImplementation(() => {
            throw new Error('No signatures found matching the expected signature for payload');
        });

        const req = mockReq({ headers: { 'stripe-signature': 't=123,v1=invalido' } });
        const res = mockRes();

        await handler(req, res);

        expect((res as any).status).toHaveBeenCalledWith(400);
        expect((res as any).json).toHaveBeenCalledWith(
            expect.objectContaining({ error: expect.stringContaining('Assinatura inválida') })
        );
    });

    it('não deve chamar nenhum use case quando a assinatura é inválida', async () => {
        mockConstructEvent.mockImplementation(() => { throw new Error('invalid'); });

        const executeSpy = jest.spyOn(confirmPdfPayment, 'execute');
        const req = mockReq({ headers: { 'stripe-signature': 't=123,v1=invalido' } });

        await handler(req, mockRes());

        expect(executeSpy).not.toHaveBeenCalled();
    });

    it('deve retornar 200 com assinatura válida', async () => {
        mockConstructEvent.mockReturnValue({
            type: 'invoice.payment_failed',
            data: { object: { id: 'in_123' } }
        });

        orderGateway.orderToReturnBySession = makeOrder();
        const req = mockReq({ headers: { 'stripe-signature': 't=123,v1=valido' } });
        const res = mockRes();

        await handler(req, res);

        expect((res as any).status).toHaveBeenCalledWith(200);
        expect((res as any).json).toHaveBeenCalledWith({ received: true });
    });
});

describe('StripeWebhookRoute — checkout.session.completed (pagamento PDF)', () => {
    it('deve confirmar o pagamento do pedido quando mode=payment', async () => {
        mockConstructEvent.mockReturnValue({
            type: 'checkout.session.completed',
            data: {
                object: {
                    id: 'cs_test_123',
                    mode: 'payment',
                    payment_method_types: ['card'],
                }
            }
        });

        orderGateway.orderToReturnBySession = makeOrder();
        const req = mockReq({ headers: { 'stripe-signature': 't=1,v1=ok' } });

        await handler(req, mockRes());

        expect(orderGateway.updateStatusCalled).toBe(true);
        expect(orderGateway.updateStatusCalledWith?.status).toBe(OrderStatus.PAID);
    });

    it('deve chamar constructEvent com o body e a assinatura corretos', async () => {
        const fakeBody = Buffer.from('{"type":"checkout.session.completed"}');
        mockConstructEvent.mockReturnValue({
            type: 'checkout.session.completed',
            data: { object: { id: 'cs_test_456', mode: 'payment', payment_method_types: ['card'] } }
        });

        orderGateway.orderToReturnBySession = makeOrder();
        const req = mockReq({
            headers: { 'stripe-signature': 't=999,v1=sig' },
            body: fakeBody
        });

        await handler(req, mockRes());

        expect(mockConstructEvent).toHaveBeenCalledWith(fakeBody, 't=999,v1=sig', 'whsec_fake');
    });
});

describe('StripeWebhookRoute — checkout.session.completed (assinatura)', () => {
    it('deve confirmar a assinatura quando mode=subscription', async () => {
        mockConstructEvent.mockReturnValue({
            type: 'checkout.session.completed',
            data: {
                object: {
                    id: 'cs_sub_123',
                    mode: 'subscription',
                    subscription: 'sub_abc',
                    customer: 'cus_abc',
                    metadata: { userId: 'user-1', plan: 'PRO' },
                }
            }
        });

        const saveSpy = jest.spyOn(subscriptionGateway, 'save');
        const req = mockReq({ headers: { 'stripe-signature': 't=1,v1=ok' } });

        await handler(req, mockRes());

        expect(saveSpy).toHaveBeenCalled();
    });
});
