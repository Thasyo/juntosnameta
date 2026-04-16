import type { PdfConfigurationGateway } from "../../domain/pdfConfiguration/gateway/pdfConfiguration.gateway";
import type { GoalGateway } from "../../domain/goal/gateway/Goal.gateway";
import type { PdfGeneratorGateway } from "../../domain/pdfConfiguration/gateway/pdfGenerator.gateway";
import type { UseCase } from "../usecase";
import { PdfConfiguration } from "../../domain/pdfConfiguration/entity/pdfConfiguration.entity";

export type PreviewPdfInputDto = {
    goalId: string;
    pdfConfig: {
        goalId: string;
        themeColor: "EMERALD" | "BLUE" | "PURPLE" | "PINK" | "BLACK" | "WHITEGOLD";
        useDarkTheme: boolean;
        boxStyle: "SQUARE" | "ROUNDED" | "MINIMALIST" | "SHADOW" | "CARD";
        background: "WHITE" | "PAPER" | "GRID" | "DOTTED";
        customTitle?: string | undefined;
        motivationalPhrase?: string | undefined;
        userPhotoUrl?: string | undefined;
        showDeadline: boolean;
        showCountdown: boolean;
        showSignature: boolean;
        layout: "GRID" | "LIST" | "CALENDAR" | "HONEYCOMB" | "STAIRS";
        valueDisplay: "FULL" | "INDEX" | "HIDDEN";
        includeProgress: boolean;
        includeHistory: boolean;
        showHabitTracker: boolean;
        showQRCode: boolean;
        format: "A4" | "A5";
        orientation: "VERTICAL" | "HORIZONTAL";
        marginStyle: "COMPACT" | "SPACIOUS";
        isPrintOptimized: boolean;
        isGamified: boolean;
        iconStyle?: "CHECK" | "START" | "FIRE" | "COIN";
        showMilestones: boolean;
        removeWatermark: boolean;
    }
    userId: string;
};

export type PreviewPdfOutputDto = {
    pdfBuffer: Buffer;
    fileName: string;
};

export class PreviewPdfUseCase implements UseCase<PreviewPdfInputDto, PreviewPdfOutputDto>
{
    private constructor(
        private readonly goalGateway: GoalGateway,
        private readonly pdfGenerator: PdfGeneratorGateway
    ){}

    public static create(
        goalGateway: GoalGateway,
        pdfGenerator: PdfGeneratorGateway
    ): PreviewPdfUseCase {
        return new PreviewPdfUseCase(goalGateway, pdfGenerator);
    }

    public async execute(input: PreviewPdfInputDto): Promise<PreviewPdfOutputDto> 
    {
        const goal = await this.goalGateway.findById(input.goalId); 

        if (!goal || goal.getUserID() !== input.userId) 
        {
            throw new Error("Meta não encontrada ou acesso negado.");
        }

        const pdfConfig = PdfConfiguration.create(input.pdfConfig);

        const pdfBuffer = await this.pdfGenerator.generate(pdfConfig, goal);

        return {
            pdfBuffer,
            fileName: `preview.pdf`
        };
    }
}