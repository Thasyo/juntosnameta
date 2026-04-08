import type { PrismaClient } from "@prisma/client/extension";
import { PdfConfiguration } from "../../../domain/pdfConfiguration/entity/pdfConfiguration.entity";
import { PdfConfigurationGateway } from "../../../domain/pdfConfiguration/gateway/pdfConfiguration.gateway";

export class PdfConfigurationRepository implements PdfConfigurationGateway 
{
    constructor(private readonly prismaClient: PrismaClient)
    {}

    public static create(prismaClient: PrismaClient): PdfConfigurationRepository
    {
        return new PdfConfigurationRepository(prismaClient);
    }

    public async save(config: PdfConfiguration): Promise<void>
    {
        const data = config.getProps();

        await this.prismaClient.pdfConfiguration.upsert({
            where: { goalId: data.goalId },
            update: {
                themeColor: data.themeColor,
                boxStyle: data.boxStyle,
                background: data.background,
                customTitle: data.customTitle,
                motivationalPhrase: data.motivationalPhrase,
                showDeadline: data.showDeadline,
                showSignature: data.showSignature,
                layout: data.layout,
                valueDisplay: data.valueDisplay,
                includeProgress: data.includeProgress,
                includeHistory: data.includeHistory,
                format: data.format,
                orientation: data.orientation,
                marginStyle: data.marginStyle,
                isPrintOptimized: data.isPrintOptimized,
                isGamified: data.isGamified,
                iconStyle: data.iconStyle,
                removeWatermark: data.removeWatermark,
            },
            create: {
                id: data.id,
                goalId: data.goalId,
                themeColor: data.themeColor,
                boxStyle: data.boxStyle,
                background: data.background,
                customTitle: data.customTitle,
                motivationalPhrase: data.motivationalPhrase,
                showDeadline: data.showDeadline,
                showSignature: data.showSignature,
                layout: data.layout,
                valueDisplay: data.valueDisplay,
                includeProgress: data.includeProgress,
                includeHistory: data.includeHistory,
                format: data.format,
                orientation: data.orientation,
                marginStyle: data.marginStyle,
                isPrintOptimized: data.isPrintOptimized,
                isGamified: data.isGamified,
                iconStyle: data.iconStyle,
                removeWatermark: data.removeWatermark,
            },
        });
    }

    public async findByGoalId(goalId: string): Promise<PdfConfiguration | null>
    {
        const model = await this.prismaClient.pdfConfiguration.findUnique({
            where: { goalId }
        });

        if (!model)
        {
            return null;
        }

        return PdfConfiguration.with({
            ...model,
            customTitle: model.customTitle ?? undefined,
            motivationalPhrase: model.motivationalPhrase ?? undefined,
            iconStyle: model.iconStyle ?? undefined,
            createdAt: model.createdAt.toISOString(),
            updatedAt: model.updatedAt.toISOString(),
        });
    }
}