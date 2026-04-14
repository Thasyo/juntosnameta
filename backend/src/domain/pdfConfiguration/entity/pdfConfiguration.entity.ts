import { BoxStylesType, BoxStyleType } from "../types/boxStyle.type";
import { LayoutType, LayoutTypes } from "../types/layout.type";
import { BackgroundType, BackgroundTypes } from "../types/background.type";
import { ValueDisplayType } from "../types/valueDisplay.type";
import { FormatType } from "../types/format.type";
import { OrientationType } from "../types/orientation.type";
import { MarginStyleType } from "../types/marginStyle.type";
import { IconStyleType } from "../types/iconStyle.type";
import { ThemeColorType, ThemeColorTypes } from "../types/themeColor.type";

export type PdfConfigurationProps = {
    id: string;
    goalId: string;
    themeColor: ThemeColorType;
    useDarkTheme: boolean;
    boxStyle: BoxStyleType;
    background: BackgroundType;
    customTitle?: string | undefined;
    motivationalPhrase?: string | undefined;
    userPhotoUrl?: string | undefined;
    showDeadline: boolean;
    showCountdown: boolean;
    showSignature: boolean;
    layout: LayoutType;
    valueDisplay: ValueDisplayType;
    includeProgress: boolean;
    includeHistory: boolean;
    showHabitTracker: boolean;
    showQRCode: boolean;
    format: FormatType;
    orientation: OrientationType;
    marginStyle: MarginStyleType;
    isPrintOptimized: boolean;
    isGamified: boolean;
    iconStyle?: IconStyleType | undefined;
    showMilestones: boolean;
    removeWatermark: boolean;
    createdAt: string;
    updatedAt: string;
}

export type CreatePdfConfigurationProps = Omit<PdfConfigurationProps, 'id' | 'createdAt' | 'updatedAt'>;

export class PdfConfiguration {
    private readonly BASE_PRICE = 4.99;

    private constructor(private props: PdfConfigurationProps) {}

    public static create(props: CreatePdfConfigurationProps): PdfConfiguration {
        return new PdfConfiguration({
            ...props,
            id: crypto.randomUUID().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
    }

    public static with(props: PdfConfigurationProps): PdfConfiguration {
        return new PdfConfiguration(props);
    }

    public getProps() { return { ...this.props }; }
    public getGoalId() { return this.props.goalId; }

    public getPriceBreakdown(): { description: string; price: number }[] {
        const items: { description: string; price: number }[] = [
            { description: "Geração de PDF Personalizado (Base)", price: this.BASE_PRICE }
        ];

        if(this.props.showQRCode) {
            items.push({ description: "Upgrade: Adicionar QRCode da Meta", price: 2.49 });
        }

        if (this.props.removeWatermark) {
            items.push({ description: "Upgrade: Remover marca d'água", price: 2.99 });
        }

        if (this.props.isGamified) {
            items.push({ description: "Upgrade: Modo Gamificado", price: 4.99 });
        }

        if(this.props.isPrintOptimized) {
            items.push({ description: "Upgrade: Otimizar para Impressão", price: 0.99 });
        }

        return items;
    }

    public getTotalPrice(): number {
        const total = this.getPriceBreakdown().reduce((sum, item) => sum + item.price, 0);
        return parseFloat(total.toFixed(2));
    }

    public update(data: Partial<Omit<PdfConfigurationProps, 'id' | 'goalId' | 'createdAt' | 'updatedAt'>>): void {
        Object.assign(this.props, data);
        this.props.updatedAt = new Date().toISOString();
    }
}