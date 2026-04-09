import { PrismaClient } from "@prisma/client/extension";
import { PdfConfiguration } from "../../../domain/pdfConfiguration/entity/pdfConfiguration.entity";
import { PdfConfigurationGateway } from "../../../domain/pdfConfiguration/gateway/pdfConfiguration.gateway";
import { BoxStyleType } from "../../../domain/pdfConfiguration/types/boxStyle.type";
import { BackgroundType } from "../../../domain/pdfConfiguration/types/background.type";
import { LayoutType } from "../../../domain/pdfConfiguration/types/layout.type";
import { ValueDisplayType } from "../../../domain/pdfConfiguration/types/valueDisplay.type";
import { FormatType } from "../../../domain/pdfConfiguration/types/format.type";
import { OrientationType } from "../../../domain/pdfConfiguration/types/orientation.type";
import { MarginStyleType } from "../../../domain/pdfConfiguration/types/marginStyle.type";
import { IconStyleType } from "../../../domain/pdfConfiguration/types/iconStyle.type";
import { ThemeColorType } from "../../../domain/pdfConfiguration/types/themeColor.type";

export class PdfConfigurationRepository implements PdfConfigurationGateway {
    constructor(private readonly prismaClient: PrismaClient) {}

    public static create(prismaClient: PrismaClient): PdfConfigurationRepository {
        return new PdfConfigurationRepository(prismaClient);
    }

    public async save(config: PdfConfiguration): Promise<void>
    {
        const data = config.getProps();

        const persistenceData = {
            themeColor: data.themeColor,
            useDarkTheme: data.useDarkTheme,
            backgroundTexture: data.background,
            layoutType: data.layout,
            boxStyle: data.boxStyle,
            customTitle: data.customTitle ?? null,
            motivationalPhrase: data.motivationalPhrase ?? null,
            userPhotoUrl: data.userPhotoUrl ?? null,
            showCountdown: data.showCountdown,
            showSignature: data.showSignature,
            isGamified: data.isGamified,
            iconStyle: data.iconStyle ?? "check",
            showMilestones: data.showMilestones,
            showHabitTracker: data.showHabitTracker,
            showQRCode: data.showQRCode,
            removeWatermark: data.removeWatermark,
            pageSize: data.format,
            orientation: data.orientation,
            marginStyle: data.marginStyle,
        };

        await this.prismaClient.pdfConfiguration.upsert({
            where: { goalId: data.goalId },
            update: persistenceData,
            create: {
                id: data.id,
                goalId: data.goalId,
                ...persistenceData
            },
        });
    }

    public async findByGoalId(goalId: string): Promise<PdfConfiguration | null>
    {
        const model = await this.prismaClient.pdfConfiguration.findUnique({
            where: { goalId }
        });

        if (!model) return null;

        return PdfConfiguration.with({
            id: model.id,
            goalId: model.goalId,
            themeColor: model.themeColor as ThemeColorType,
            useDarkTheme: model.useDarkTheme,
            boxStyle: model.boxStyle as BoxStyleType,
            background: model.backgroundTexture as BackgroundType,
            customTitle: model.customTitle ?? undefined,
            motivationalPhrase: model.motivationalPhrase ?? undefined,
            userPhotoUrl: model.userPhotoUrl ?? undefined,
            showDeadline: model.showCountdown, 
            showCountdown: model.showCountdown,
            showSignature: model.showSignature,
            layout: model.layoutType as LayoutType,
            valueDisplay: "FULL" as ValueDisplayType,
            includeProgress: true,
            includeHistory: true,
            showHabitTracker: model.showHabitTracker,
            showQRCode: model.showQRCode,
            format: model.pageSize as FormatType,
            orientation: model.orientation as OrientationType,
            marginStyle: model.marginStyle as MarginStyleType,
            isPrintOptimized: true,
            isGamified: model.isGamified,
            iconStyle: (model.iconStyle as IconStyleType) ?? undefined,
            showMilestones: model.showMilestones,
            removeWatermark: model.removeWatermark,
            createdAt: model.createdAt.toISOString(),
            updatedAt: model.updatedAt.toISOString(),
        });
    }
}