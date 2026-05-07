import { describe, expect, it, beforeEach } from '@jest/globals';
import { DownloadPdfUseCase } from '../../../src/usecases/pdfConfiguration/downloadPdf.usecase';
import { PdfConfigurationGatewayMock } from '../../mocks/PdfConfigurationGatewayMock';
import { OrderGatewayMock } from '../../mocks/OrderGatewayMock';
import { GoalGatewayMock } from '../../mocks/GoalGatewayMock';
import { PdfGeneratorGatewayMock } from '../../mocks/PdfGeneratorGatewayMock';
import { Goal } from '../../../src/domain/goal/entity/Goal.entity';
import { Order, OrderStatus } from '../../../src/domain/order/entity/order.entity';
import { PdfConfiguration } from '../../../src/domain/pdfConfiguration/entity/pdfConfiguration.entity';

const USER_ID = 'user-123';
const GOAL_ID = 'goal-123';

const makeGoal = (userId = USER_ID) => Goal.with({
    id: GOAL_ID,
    title: 'Minha Meta',
    description: 'Descrição da meta',
    targetAmount: 1000,
    deadline: new Date(Date.now() + 86400000).toISOString(),
    userID: userId,
    challengeType: "CLASSICO",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
});

const makePaidOrder = () => Order.with({
    id: 'order-123',
    userId: USER_ID,
    goalId: GOAL_ID,
    stripeSessionId: 'cs_test_session123',
    status: OrderStatus.PAID,
    totalAmount: 4.99,
    currency: 'BRL',
    items: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
});

const makePdfConfig = () => PdfConfiguration.with({
    id: 'pdf-config-123',
    goalId: GOAL_ID,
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
    removeWatermark: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
});

describe('DownloadPdfUseCase', () => {
    let pdfConfigGateway: PdfConfigurationGatewayMock;
    let orderGateway: OrderGatewayMock;
    let goalGateway: GoalGatewayMock;
    let pdfGenerator: PdfGeneratorGatewayMock;
    let useCase: DownloadPdfUseCase;

    beforeEach(() => {
        pdfConfigGateway = new PdfConfigurationGatewayMock();
        orderGateway = new OrderGatewayMock();
        goalGateway = new GoalGatewayMock();
        pdfGenerator = new PdfGeneratorGatewayMock();
        useCase = DownloadPdfUseCase.create(pdfConfigGateway, orderGateway, goalGateway, pdfGenerator);

        goalGateway.goalToReturn = makeGoal();
        orderGateway.orderToReturnByGoal = makePaidOrder();
        pdfConfigGateway.configToReturn = makePdfConfig();
    });

    describe('execute()', () => {
        it('should return a pdf buffer and sanitized filename for a paid order', async () => {
            const result = await useCase.execute({ goalId: GOAL_ID, userId: USER_ID });

            expect(result.pdfBuffer).toEqual(Buffer.from('mock-pdf-content'));
            expect(result.fileName).toBe('Minha-Meta.pdf');
        });

        it('should call pdfGenerator.generate', async () => {
            await useCase.execute({ goalId: GOAL_ID, userId: USER_ID });

            expect(pdfGenerator.generateCalled).toBe(true);
        });

        it('should throw when the goal is not found', async () => {
            goalGateway.goalToReturn = null;

            await expect(
                useCase.execute({ goalId: GOAL_ID, userId: USER_ID })
            ).rejects.toThrow('Meta não encontrada ou acesso negado.');
        });

        it('should throw when the goal belongs to a different user', async () => {
            goalGateway.goalToReturn = makeGoal('other-user-456');

            await expect(
                useCase.execute({ goalId: GOAL_ID, userId: USER_ID })
            ).rejects.toThrow('Meta não encontrada ou acesso negado.');
        });

        it('should throw when there is no paid order for the goal', async () => {
            orderGateway.orderToReturnByGoal = null;

            await expect(
                useCase.execute({ goalId: GOAL_ID, userId: USER_ID })
            ).rejects.toThrow('Acesso negado: você precisa concluir o pagamento');
        });

        it('should throw when the order is still pending (not paid)', async () => {
            orderGateway.orderToReturnByGoal = Order.with({
                id: 'order-123',
                userId: USER_ID,
                goalId: GOAL_ID,
                stripeSessionId: 'cs_test_session123',
                status: OrderStatus.PENDING,
                totalAmount: 4.99,
                currency: 'BRL',
                items: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });

            await expect(
                useCase.execute({ goalId: GOAL_ID, userId: USER_ID })
            ).rejects.toThrow('Acesso negado: você precisa concluir o pagamento');
        });

        it('should throw when the pdf configuration is not found', async () => {
            pdfConfigGateway.configToReturn = null;

            await expect(
                useCase.execute({ goalId: GOAL_ID, userId: USER_ID })
            ).rejects.toThrow('Configuração do PDF não encontrada.');
        });

        it('should sanitize the filename by removing special characters', async () => {
            goalGateway.goalToReturn = Goal.with({
                id: GOAL_ID,
                title: 'Meta: Viagem & Férias!',
                description: 'Descrição',
                targetAmount: 1000,
                deadline: new Date(Date.now() + 86400000).toISOString(),
                userID: USER_ID,
                challengeType: "CLASSICO",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });

            const result = await useCase.execute({ goalId: GOAL_ID, userId: USER_ID });

            expect(result.fileName).not.toContain(':');
            expect(result.fileName).not.toContain('&');
            expect(result.fileName).not.toContain('!');
            expect(result.fileName).toMatch(/\.pdf$/);
        });
    });
});
