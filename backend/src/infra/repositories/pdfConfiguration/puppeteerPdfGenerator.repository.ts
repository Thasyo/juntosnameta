import puppeteer from 'puppeteer';
import handlebars from 'handlebars';
import fs from 'fs';
import path from 'path';
import * as QRCode from 'qrcode';
import { PdfConfiguration } from "../../../domain/pdfConfiguration/entity/pdfConfiguration.entity";
import { PdfGeneratorGateway } from "../../../domain/pdfConfiguration/gateway/pdfGenerator.gateway";
import { Goal } from '../../../domain/goal/entity/Goal.entity';

export class PuppeteerPdfGenerator implements PdfGeneratorGateway {
    
    public async generate(config: PdfConfiguration, goalData: Goal): Promise<Buffer> {
        
        const props = config.getProps();
        const daysRemaining = goalData.getDeadline() ? this.calculateDaysRemaining(goalData.getDeadline()) : null;
        const deadline = goalData.getDeadline();
        const today = new Date();
        const isDark = props.useDarkTheme;

        if (!handlebars.helpers.eq) {
            handlebars.registerHelper('eq', (a, b) => a === b);
        }

        let qrCodeBase64 = '';
        if (props.showQRCode) {
            const goalUrl = `${process.env.APP_URL}/goals/${goalData.getId()}`;
            qrCodeBase64 = await QRCode.toDataURL(goalUrl);
        }

        const getColors = (themeColor: string, isDark: boolean) => {
            const palette: Record<string, string> = {
                EMERALD: '#10b981',
                BLUE: '#3b82f6',
                PURPLE: '#8b5cf6',
                PINK: '#ec4899',
                BLACK: '#1e293b',
                WHITEGOLD: '#bf953f'
            };

            const primary = palette[themeColor] || palette.EMERALD;
            
            return {
                primary,
                bg: isDark ? '#121212' : '#ffffff',
                cardBg: isDark ? '#1a1a1a' : '#f8fafc',
                text: isDark ? '#F8FAFC' : '#1e293b',
                border: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                muted: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.4)',
                textureOpacity: isDark ? '0.05' : '0.03'
            };
        };

        const colors = getColors(props.themeColor, props.useDarkTheme);

        const borderStyle = props.themeColor === 'WHITEGOLD' 
            ? `border: 2px solid; border-image: linear-gradient(to right, #bf953f, #fcf6ba, #b38728) 1;`
            : `border: 1px solid ${colors.border};`;
        
        const logoPath = path.resolve(__dirname, '../../../package/assets/logo2.png');
        const watermarkPath = path.resolve(__dirname, '../../../package/assets/marca.png');
        const logoBase64 = fs.readFileSync(logoPath).toString('base64');
        const watermarkBase64 = fs.readFileSync(watermarkPath).toString('base64');

        const logoDataUri = `data:image/png;base64,${logoBase64}`;
        const watermarkDataUri = `data:image/png;base64,${watermarkBase64}`;

        const steps = this.generateSteps(Number(goalData.getTargetAmount()), props.isGamified);

        const context = {
            ...props,
            steps,
            qrCodeUrl: qrCodeBase64,
            hasDeadline: !!daysRemaining,
            logoDataUri,
            watermarkDataUri,
            targetAmountFormatted: Number(goalData.getTargetAmount()).toLocaleString('pt-BR', { 
                style: 'currency', 
                currency: 'BRL' 
            }),
            removeWatermark: props.removeWatermark,
            primaryColor: colors.primary,
            bgColor: colors.bg,
            textColor: colors.text,
            cardBgColor: colors.cardBg,
            borderColor: colors.border,
            generationDate: today.toLocaleDateString('pt-BR'),
            deadlineDate: deadline ? new Date(deadline).toLocaleDateString('pt-BR') : null,
            daysRemaining: deadline ? this.calculateDaysRemaining(deadline) : null,
            showCountdown: props.showCountdown,
            isGamified: props.isGamified,
            boxStyle: props.isGamified ? 'ROUNDED' : props.boxStyle
        };

        const htmlTemplate = `
            <html>
                <head>
                    <script src="https://cdn.tailwindcss.com"></script>
                    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&display=swap" rel="stylesheet">
                    <style>

                        :root {

                            --primary: ${colors.primary};

                            --bg: ${colors.bg};

                            --text: ${colors.text};

                            --card-bg: ${colors.cardBg};

                            --border: ${colors.border};

                            --hex-width: 50px;

                            --hex-height: 55px;

                        }

                        html, body {

                            height: 100%;

                            margin: 0;

                            padding: 0;

                            overflow: hidden;

                        }

                        body {

                            display: flex;

                            flex-direction: column;

                            box-sizing: border-box;

                            background-color: var(--bg);

                            color: var(--text);

                            /* Implementação de Texturas */

                            {{#if (eq backgroundTexture 'GRID')}}

                                background-image: radial-gradient(var(--border) 1px, transparent 1px);

                                background-size: 20px 20px;

                            {{/if}}

                            {{#if (eq backgroundTexture 'DOTTED')}}

                                background-image: radial-gradient(var(--border) 1.5px, transparent 1.5px);

                                background-size: 15px 15px;

                            {{/if}}

                            {{#if (eq backgroundTexture 'PAPER')}}

                                background-color: #f4f1ea;

                                background-image: linear-gradient(#e1e1e1 1px, transparent 1px);

                                background-size: 100% 30px;

                            {{/if}}

                        }

                        {{#if isPrintOptimized}}

                            @media print {

                                body { background: white !important; color: black !important; }

                                .grid-square { border: 1px solid #000 !important; background: none !important; }

                            }

                        {{/if}}

                        .main-card {

                            flex: 1;

                            display: flex;

                            flex-direction: column;

                            overflow: visible;

                            border-radius: {{#if (eq boxStyle 'ROUNDED')}}32px{{else}}5px{{/if}};

                            border: 1px solid var(--border);

                            background-color: var(--card-bg);

                            position: relative;

                            z-index: 1;

                            {{#if backgroundTexture}}
                                {{#if (eq backgroundTexture 'GRID')}}
                                    background-image: radial-gradient(var(--border) 1px, transparent 1px);
                                    background-size: 20px 20px;
                                {{/if}}
                                {{#if (eq backgroundTexture 'DOTTED')}}
                                    background-image: radial-gradient(var(--border) 1.5px, transparent 1.5px);
                                    background-size: 15px 15px;
                                {{/if}}
                                {{#if (eq backgroundTexture 'PAPER')}}
                                    background-image: linear-gradient(#e1e1e1 1px, transparent 1px);
                                    background-size: 100% 30px;
                                {{/if}}
                            {{/if}}

                        }

                        .watermark-container {
                            position: absolute;
                            top: 50%;
                            left: 50%;
                            transform: translate(-50%, -50%) rotate(-10deg);
                            width: 80%;
                            height: auto;
                            opacity: 0.25; /* Ajuste a opacidade aqui */
                            z-index: 9999; /* Garante que fique acima dos hexágonos */
                            pointer-events: none;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                        }

                        .watermark-image {
                            width: 100%;
                            height: auto;
                            display: block;
                        }

                        .grid-square {

                            aspect-ratio: 1;

                            display: flex; 

                            width: 100%;

                            min-height: 50px;

                            max-width: 60px;

                            align-items: center; 

                            justify-content: center;

                            transition: all 0.2s;

                            background: rgba(255, 255, 255, 0.85);

                            

                            border: 2px solid var(--primary) !important;



                            {{#if (eq boxStyle 'ROUNDED')}} 

                                border-radius: 12px; 

                            {{/if}}

                            

                            {{#if (eq boxStyle 'SQUARE')}} 

                                border-radius: 0px; 

                            {{/if}}

                            

                            {{#if (eq boxStyle 'MINIMALIST')}} 

                                border: none !important; 

                                background: var(--border); 

                            {{/if}}

                            

                            {{#if (eq boxStyle 'SHADOW')}} 

                                box-shadow: 0 4px 10px rgba(0,0,0,0.1); 

                                border-radius: 2px;

                            {{/if}}

                            

                            {{#if (eq boxStyle 'CARD')}} 

                                background: var(--card-bg); 

                                border-style: dashed !important; 

                                border-width: 2px;

                                border-bottom-width: 4px;

                            {{/if}}

                        }



                        /* Remove o fundo do container pai para evitar o quadrado sólido */

                        .milestone-active {

                            background-color: transparent !important; 

                            z-index: 20;

                        }



                        /* Aplica a cor amarela/ouro APENAS à borda do hexágono */

                        .milestone-active::before {

                            background-color: #ffd700 !important; /* Cor de destaque */

                            filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.8));

                        }



                        /* Mantém o interior branco ou pode mudar para um tom amarelado claro */

                        .milestone-active::after {

                            background-color: #fff !important; 

                            /* Opcional: background-color: #fffdf0 !important; */

                        }



                        /* Estilização do ícone para garantir que ele não herde filtros indesejados */

                        .milestone-icon {

                            position: absolute;

                            /* Ajuste fino: subimos menos e trazemos mais para a esquerda */

                            top: 3px;    

                            

                            font-size: 15px;

                            line-height: 1;

                            z-index: 999 !important;

                            

                            /* Forçamos o ícone a não sofrer interferência do grid pai */

                            display: block;

                            pointer-events: none; 

                        }

                        .honeycomb-container {

                            display: grid;

                            grid-template-columns: repeat({{#if (eq orientation 'HORIZONTAL')}}15{{else}}10{{/if}}, var(--hex-width));

                            justify-content: center;

                            /* Row gap negativo para as pontas se encaixarem verticalmente */

                            row-gap: -20px; 

                            column-gap: 2px;

                            padding: 20px 0;

                            margin: 0 auto;

                        }



                        .honeycomb-item {

                            width: var(--hex-width);

                            height: var(--hex-height);

                            position: relative;

                            display: flex;

                            align-items: center;

                            justify-content: center;

                            padding: 2px;

                            margin: 0;

                            overflow: visible !important; 

                            z-index: 1;

                        }

                        .honeycomb-item::before {

                            content: '';

                            position: absolute;

                            inset: 0;

                            background-color: var(--primary);

                            clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);

                            z-index: -2;

                        }

                        .honeycomb-item::after {

                            content: '';

                            position: absolute;

                            inset: 1.5px;

                            background-color: #fff;

                            clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);

                            z-index: -1;

                        }

                        {{#if (eq orientation 'VERTICAL')}}

                            .honeycomb-item:nth-child(20n+11), 

                            .honeycomb-item:nth-child(20n+12), 

                            .honeycomb-item:nth-child(20n+13), 

                            .honeycomb-item:nth-child(20n+14), 

                            .honeycomb-item:nth-child(20n+15),

                            .honeycomb-item:nth-child(20n+16),

                            .honeycomb-item:nth-child(20n+17),

                            .honeycomb-item:nth-child(20n+18),

                            .honeycomb-item:nth-child(20n+19),

                            .honeycomb-item:nth-child(20n+20) {

                                /* Desloca metade da largura do hexágono + metade do gap */

                                transform: translateX(calc(var(--hex-width) / 2));

                            }
                        
                        {{/if}}

                        {{#if (eq orientation 'HORIZONTAL')}}
                            .honeycomb-container {
                                grid-template-columns: repeat(15, var(--hex-width));
                                row-gap: -15px;
                            }

                            .honeycomb-item:nth-child(30n+16), 
                            .honeycomb-item:nth-child(30n+17), 
                            .honeycomb-item:nth-child(30n+18), 
                            .honeycomb-item:nth-child(30n+19), 
                            .honeycomb-item:nth-child(30n+20),
                            .honeycomb-item:nth-child(30n+21),
                            .honeycomb-item:nth-child(30n+22),
                            .honeycomb-item:nth-child(30n+23),
                            .honeycomb-item:nth-child(30n+24),
                            .honeycomb-item:nth-child(30n+25),
                            .honeycomb-item:nth-child(30n+26),
                            .honeycomb-item:nth-child(30n+27),
                            .honeycomb-item:nth-child(30n+28),
                            .honeycomb-item:nth-child(30n+29),
                            .honeycomb-item:nth-child(30n+30) {
                                transform: translateX(calc(var(--hex-width) / 2));
                            }
                        {{/if}}

                        .honeycomb-item span {

                            font-size: 9px;

                            font-weight: 800;

                            color: var(--primary);

                            text-align: center;

                        }

                        .grid-square span, .honeycomb-item span {

                            font-size: 10px;

                            font-weight: 900;

                            text-align: center;

                            color: var(--primary);

                            line-height: 1;

                        }

                        .card-content { position: relative; z-index: 10; }

                        .grid-cols-16 { grid-template-columns: repeat(16, minmax(0, 1fr)); }
                    </style>
                </head>
                <body>
                    <header class="flex justify-between items-center mb-8 border-b pb-6" style="border-color: var(--border)">
                        <div class="flex flex-col gap-1">
                            <img src="{{logoDataUri}}" style="height: 60px; width: auto;" />
                            <p class="text-[8px] opacity-50 uppercase tracking-[0.2em] font-bold">Planejador Exclusivo</p>
                        </div>
                        
                        <div class="flex items-center gap-6 mr-3">
                            {{#if showQRCode}}
                                <div class="flex items-center gap-3 pr-6 border-r" style="border-color: var(--border)">
                                    <div class="bg-white p-1 rounded-lg shadow-sm">
                                        <img src="{{qrCodeUrl}}" class="w-16 h-16" />
                                    </div>
                                    <p class="text-[7px] font-bold opacity-60 uppercase w-20 leading-tight">Acompanhe seu progresso digital</p>
                                </div>
                            {{/if}}

                            {{#if hasDeadline}}
                                <div class="flex flex-col items-end">
                                    <div class="px-5 py-2 rounded-2xl border border-border bg-white/50 text-right">
                                        <div class="flex items-center justify-end gap-2 mb-1">
                                            <span class="text-[12px] uppercase font-bold opacity-40 tracking-wider">Prazo Final:</span>
                                            <span class="text-[14px] font-semibold" style="color: var(--primary)">{{deadlineDate}}</span>
                                        </div>
                                        {{#if showCountdown}}
                                            <div class="flex items-baseline justify-end gap-1">
                                                <span class="text-[10px] font-bold opacity-60 uppercase">Faltam </span>
                                                <span class="text-md font-black italic tracking-tighter" style="color: var(--primary)">{{daysRemaining}}</span>
                                                <span class="text-[10px] font-bold opacity-60 uppercase"> Dias</span>
                                            </div>
                                        {{/if}}
                                    </div>
                                    <p class="text-[9px] opacity-30 mt-1 mr-2 uppercase font-medium">Gerado em: {{generationDate}}</p>
                                </div>
                            {{/if}}
                        </div>
                    </header>

                    <div class="flex justify-between items-start mb-6 mr-4">
                        <div class="flex items-center gap-4">
                            {{#if userPhotoUrl}}
                                <img src="{{userPhotoUrl}}" class="w-16 h-16 rounded-full border-2 border-primary object-cover" />
                            {{/if}}
                            <div class="max-w-125">
                                <h1 class="text-xl font-black uppercase tracking-tighter" style="color: var(--primary)">
                                    {{customTitle}}
                                </h1>
                                {{#if motivationalPhrase}}
                                    <p class="text-md italic opacity-60 mb-4">"{{motivationalPhrase}}"</p>
                                {{/if}}
                                
                                {{#if showSignature}}
                                    <div class="mt-4 border-t border-black/20 w-48 pt-1">
                                        <p class="text-[8px] uppercase font-bold opacity-40 tracking-widest">Assinatura de Compromisso</p>
                                    </div>
                                {{/if}}
                            </div>
                        </div>

                        <div class="text-right">
                            <span class="block text-[11px] uppercase font-semibold opacity-40 mb-1">Objetivo Final</span>
                            <span class="text-2xl font-black tracking-tighter" style="color: var(--primary)">
                                {{targetAmountFormatted}}
                            </span>
                        </div>
                    </div>
                        <div class="main-card p-4 mr-4 mb-4" style="${borderStyle}">
                            {{#unless removeWatermark}}
                                <div class="watermark-container">
                                    <img src="{{watermarkDataUri}}" class="watermark-image" />
                                </div>
                            {{/unless}}

                            <div class="card-content">
                                <div class="{{#if isGamified}}honeycomb-container{{else}}grid {{#if (eq orientation 'HORIZONTAL')}}grid-cols-16{{else}}grid-cols-10{{/if}} gap-1{{/if}}">
                                    {{#each steps}}
                                        <div class="{{#if ../isGamified}}honeycomb-item{{else}}grid-square relative p-2{{/if}} {{#if isMilestone}}milestone-active{{/if}}">
                                            {{#if isMilestone}}
                                                <span class="milestone-icon">
                                                    {{#if (eq milestoneType 'BRONZE')}}🥉{{/if}}
                                                    {{#if (eq milestoneType 'SILVER')}}🥈{{/if}}
                                                    {{#if (eq milestoneType 'GOLD')}}🥇{{/if}}
                                                    {{#if (eq milestoneType 'DIAMOND')}}💎{{/if}}
                                                </span>
                                            {{/if}}
                                            <div class="flex flex-col items-center text-center z-10">
                                                {{#if (eq ../valueDisplay 'FULL')}}
                                                    <span class="text-[10px] font-bold" style="color: var(--primary)">R$ {{value}}</span>
                                                {{/if}}
                                                {{#if (eq ../valueDisplay 'INDEX')}}
                                                    <span class="text-[10px] font-black" style="color: var(--primary)">{{id}}</span>
                                                {{/if}}
                                                {{#if (eq ../valueDisplay 'HIDDEN')}}
                                                    <span class="opacity-30 text-sm">
                                                        {{#if (eq ../iconStyle 'CHECK')}}✓{{/if}}
                                                        {{#if (eq ../iconStyle 'FIRE')}}🔥{{/if}}
                                                        {{#if (eq ../iconStyle 'COIN')}}🪙{{/if}}
                                                        {{#if (eq ../iconStyle 'START')}}⭐{{/if}}
                                                    </span>
                                                {{/if}}
                                            </div>
                                        </div>
                                    {{/each}}
                                </div>
                            </div>
                        </div>
                    </body>
            </html>
        `;

        const template = handlebars.compile(htmlTemplate);
        const html = template(context);

        const browser = await puppeteer.launch({ 
            headless: true,
            executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/usr/bin/chromium',
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-gpu'
            ]
        });
        try {
            const page = await browser.newPage();
            await page.setContent(html, { waitUntil: 'networkidle0' });
            return Buffer.from(await page.pdf({
                format: props.format as any || 'A4',
                landscape: props.orientation === 'HORIZONTAL',
                printBackground: true,
                preferCSSPageSize: true,
                margin: props.marginStyle === 'COMPACT' 
                    ? { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' }
                    : { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' }
            }));
        } finally {
            await browser.close();
        }
    }

    private calculateDaysRemaining(deadline: Date | string): number {
        const today = new Date();
        const targetDate = new Date(deadline);
        const diffInTime = targetDate.getTime() - today.getTime();
        return Math.ceil(diffInTime / (1000 * 3600 * 24));
    }

    private generateSteps(target: number, gamified: boolean) {
        const steps = [];
        const MAX_SQUARES = 100;
        const stepValue = target / MAX_SQUARES;

        if (gamified) {
            for (let i = 1; i <= MAX_SQUARES; i++) {
                let milestone = null;
                if (i === 25) milestone = 'BRONZE';
                if (i === 50) milestone = 'SILVER';
                if (i === 75) milestone = 'GOLD';
                if (i === 100) milestone = 'DIAMOND';

                steps.push({
                    id: i,
                    value: stepValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 }),
                    isMilestone: !!milestone,
                    milestoneType: milestone
                });
            }
        } else {
            for (let i = 1; i <= MAX_SQUARES; i++) {
                steps.push({ 
                    id: i, 
                    value: stepValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) 
                });
            }
        }
        return steps;
    }
}