import type { PdfConfigurationGateway } from "../../domain/pdfConfiguration/gateway/pdfConfiguration.gateway";
import type { OrderGateway } from "../../domain/order/gateway/order.gateway";
import type { GoalGateway } from "../../domain/goal/gateway/Goal.gateway";
import type { PdfGeneratorGateway } from "../../domain/pdfConfiguration/gateway/pdfGenerator.gateway";
import { OrderStatus } from "../../domain/order/entity/order.entity";
import type { UseCase } from "../usecase";

export type DownloadPdfInputDto = {
    goalId: string;
    userId: string;
};

export type DownloadPdfOutputDto = {
    pdfBuffer: Buffer;
    fileName: string;
};

export class DownloadPdfUseCase implements UseCase<DownloadPdfInputDto, DownloadPdfOutputDto>
{
    private constructor(
        private readonly pdfConfigGateway: PdfConfigurationGateway,
        private readonly orderGateway: OrderGateway,
        private readonly goalGateway: GoalGateway,
        private readonly pdfGenerator: PdfGeneratorGateway
    ){}

    public static create(
        pdfConfigGateway: PdfConfigurationGateway,
        orderGateway: OrderGateway,
        goalGateway: GoalGateway,
        pdfGenerator: PdfGeneratorGateway
    ): DownloadPdfUseCase {
        return new DownloadPdfUseCase(pdfConfigGateway, orderGateway, goalGateway, pdfGenerator);
    }

    public async execute(input: DownloadPdfInputDto): Promise<DownloadPdfOutputDto> 
    {
        const goal = await this.goalGateway.findById(input.goalId); 

        if (!goal || goal.getUserID() !== input.userId) 
        {
            throw new Error("Meta não encontrada ou acesso negado.");
        }

        const order = await this.orderGateway.findByGoalId(input.goalId);

        if (!order || order.getStatus() !== OrderStatus.PAID)
        {
            throw new Error("Acesso negado: você precisa concluir o pagamento para baixar este PDF.");
        }

        const pdfConfig = await this.pdfConfigGateway.findByGoalId(input.goalId);

        if (!pdfConfig)
        {
            throw new Error("Configuração do PDF não encontrada.");
        }

        const pdfBuffer = await this.pdfGenerator.generate(pdfConfig, goal);

        return {
            pdfBuffer,
            fileName: `${goal.getTitle().replace(/[^\w\s]/gi, '').replace(/\s+/g, '-')}.pdf`
        };
    }
}