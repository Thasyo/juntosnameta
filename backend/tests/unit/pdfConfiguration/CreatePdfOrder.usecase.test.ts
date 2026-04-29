import { describe, expect, it, beforeEach } from '@jest/globals';
import { CreatePdfOrderUseCase, type CreatePdfOrderInputDto } from '../../../src/usecases/pdfConfiguration/createPdfOrder.usecase';
import { PdfConfigurationGatewayMock } from '../../mocks/PdfConfigurationGatewayMock';
import { OrderGatewayMock } from '../../mocks/OrderGatewayMock';
import { PaymentGatewayMock } from '../../mocks/PaymentGatewayMock';
import { PdfConfiguration } from '../../../src/domain/pdfConfiguration/entity/pdfConfiguration.entity';

const makeValidInput = (): CreatePdfOrderInputDto => ({
    userId: 'user-123',
    goalId: 'goal-123',
    themeColor: 'GREEN' as any,
    useDarkTheme: false,
    boxStyle: 'ROUNDED' as any,
    background: 'NONE' as any,
    showDeadline: true,
    showCountdown: true,
    showSignature: false,
    layout: 'GRID' as any,
    valueDisplay: 'PERCENTAGE' as any,
    includeProgress: true,
    includeHistory: false,
    showHabitTracker: false,
    showQRCode: false,
    format: 'A4' as any,
    orientation: 'PORTRAIT' as any,
    marginStyle: 'NORMAL' as any,
    isPrintOptimized: false,
    isGamified: false,
    showMilestones: false,
    removeWatermark: false
});

describe('CreatePdfOrderUseCase', () => {
    let pdfConfigGateway: PdfConfigurationGatewayMock;
    let orderGateway: OrderGatewayMock;
    let paymentGateway: PaymentGatewayMock;
    let useCase: CreatePdfOrderUseCase;

    beforeEach(() => {
        pdfConfigGateway = new PdfConfigurationGatewayMock();
        orderGateway = new OrderGatewayMock();
        paymentGateway = new PaymentGatewayMock();
        useCase = CreatePdfOrderUseCase.create(pdfConfigGateway, orderGateway, paymentGateway);
    });

    describe('execute()', () => {
        it('should return checkoutUrl and client_secret from the payment gateway', async () => {
            const result = await useCase.execute(makeValidInput());

            expect(result.checkoutUrl).toBe('https://checkout.stripe.com/pay/test');
            expect(result.client_secret).toBe('pi_test_secret123');
        });

        it('should create and save a new pdf config when none exists', async () => {
            pdfConfigGateway.configToReturn = null;

            await useCase.execute(makeValidInput());

            expect(pdfConfigGateway.saveCalled).toBe(true);
            expect(pdfConfigGateway.saveCalledWith?.getGoalId()).toBe('goal-123');
        });

        it('should update an existing pdf config instead of creating a new one', async () => {
            pdfConfigGateway.configToReturn = PdfConfiguration.with({
                id: 'existing-config-id',
                goalId: 'goal-123',
                themeColor: 'BLUE' as any,
                useDarkTheme: false,
                boxStyle: 'FLAT' as any,
                background: 'NONE' as any,
                showDeadline: false,
                showCountdown: false,
                showSignature: false,
                layout: 'LIST' as any,
                valueDisplay: 'ABSOLUTE' as any,
                includeProgress: false,
                includeHistory: false,
                showHabitTracker: false,
                showQRCode: false,
                format: 'A4' as any,
                orientation: 'PORTRAIT' as any,
                marginStyle: 'NORMAL' as any,
                isPrintOptimized: false,
                isGamified: false,
                showMilestones: false,
                removeWatermark: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });

            await useCase.execute(makeValidInput());

            expect(pdfConfigGateway.saveCalled).toBe(true);
            expect(pdfConfigGateway.saveCalledWith?.getGoalId()).toBe('goal-123');
        });

        it('should create and persist an order in the order gateway', async () => {
            await useCase.execute(makeValidInput());

            expect(orderGateway.createCalled).toBe(true);
            expect(orderGateway.orders).toHaveLength(1);
        });

        it('should call paymentGateway.createCheckoutSession', async () => {
            await useCase.execute(makeValidInput());

            expect(paymentGateway.createCheckoutSessionCalled).toBe(true);
        });

        it('should store the stripe session id in the order', async () => {
            await useCase.execute(makeValidInput());

            const savedOrder = orderGateway.orders[0];
            expect(savedOrder?.getStripeSessionId()).toBe('cs_test_session123');
        });

        it('should include the base pdf price in the order items', async () => {
            await useCase.execute(makeValidInput());

            const savedOrder = orderGateway.orders[0];
            const items = savedOrder?.getItems() ?? [];
            expect(items.some(i => i.description.includes('Base'))).toBe(true);
        });

        it('should add QR code upgrade to the order when enabled', async () => {
            await useCase.execute({ ...makeValidInput(), showQRCode: true });

            const savedOrder = orderGateway.orders[0];
            const items = savedOrder?.getItems() ?? [];
            expect(items.some(i => i.description.includes('QRCode'))).toBe(true);
        });
    });
});
