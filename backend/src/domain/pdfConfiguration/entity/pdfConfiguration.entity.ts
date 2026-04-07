export type PdfConfigurationProps = {
    id: string;
    goalId: string;
    themeColor: string;
    boxStyle: string;
    background: string;
    customTitle?: string;
    motivationalPhrase?: string;
    showDeadline: boolean;
    showSignature: boolean;
    layout: string;
    valueDisplay: string;
    includeProgress: boolean;
    includeHistory: boolean;
    format: string;
    orientation: string;
    marginStyle: string;
    isPrintOptimized: boolean;
    isGamified: boolean;
    iconStyle?: string;
    removeWatermark: boolean;
    createdAt: string;
    updatedAt: string;
}

export type CreatePdfConfigurationProps = Omit<PdfConfigurationProps, 'id' | 'createdAt' | 'updatedAt'>;

export class PdfConfiguration
{
    private readonly BASE_PRICE = 3.99;

    private constructor(private props: PdfConfigurationProps)
    {}

    public static create(props: CreatePdfConfigurationProps): PdfConfiguration
    {
        return new PdfConfiguration({
            ...props,
            id: crypto.randomUUID().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
    }

    public static with(props: PdfConfigurationProps): PdfConfiguration
    {
        return new PdfConfiguration(props);
    }

    public getProps() {
        return { ...this.props };
    }

    public getGoalId() 
    { 
        return this.props.goalId; 
    }

    public getPriceBreakdown(): { description: string; price: number }[]
    {
        const items: { description: string; price: number }[] = [
            { description: "Geração de PDF Personalizado (Base)", price: this.BASE_PRICE }
        ];

        if (this.props.themeColor !== 'emerald') {
            items.push({ description: `Adicional: Cor ${this.props.themeColor}`, price: 0.99 });
        }

        if (this.props.boxStyle !== 'square') {
            items.push({ description: `Adicional: Estilo ${this.props.boxStyle}`, price: 0.99 });
        }

        if (this.props.background !== 'white') {
            items.push({ description: "Adicional: Fundo/Textura", price: 0.99 });
        }

        if (this.props.layout !== 'grid') {
            items.push({ description: "Adicional: Layout Especial", price: 0.99 });
        }

        if (this.props.isGamified) {
            items.push({ description: "Upgrade: Modo Gamificado", price: 4.99 });
        }

        if (this.props.removeWatermark) {
            items.push({ description: "Upgrade: Remover marca d'água", price: 2.99 });
        }

        return items;
    }

    public getTotalPrice(): number
    {
        const total = this.getPriceBreakdown().reduce((sum, item) => sum + item.price, 0);
        return parseFloat(total.toFixed(2));
    }

    public update(data: Partial<Omit<PdfConfigurationProps, 'id' | 'goalId' | 'createdAt' | 'updatedAt'>>): void
    {
        Object.assign(this.props, data);
        this.props.updatedAt = new Date().toISOString();
    }
}