import puppeteer from 'puppeteer';
import handlebars from 'handlebars';
import { PdfConfiguration } from "../../../domain/pdfConfiguration/entity/pdfConfiguration.entity";
import { PdfGeneratorGateway } from "../../../domain/pdfConfiguration/gateway/pdfGenerator.gateway";
import { Goal } from '../../../domain/goal/entity/Goal.entity';

export class PuppeteerPdfGenerator implements PdfGeneratorGateway
{
    
    public async generate(config: PdfConfiguration, goalData: Goal): Promise<Buffer>
    {
        const props = config.getProps();
        
        const htmlTemplate = `
            <html>
                <head>
                    <script src="https://cdn.tailwindcss.com"></script>
                    <style>
                        body { background-color: {{background}}; }
                        .box { border: 2px solid {{themeColor}}; }
                        <style>
                        :root {
                            --primary-color: ${props.themeColor}; /* Ex: #FFD700 */
                            --bg-color: ${props.background};       /* Ex: #F4F4F4 */
                            --border-radius: ${props.boxStyle === 'rounded' ? '12px' : '0px'};
                            --shadow: ${props.boxStyle === 'shadow' ? '0 4px 10px rgba(0,0,0,0.1)' : 'none'};
                        }

                        .square {
                            width: 45px;
                            height: 45px;
                            border: 2px solid var(--primary-color);
                            border-radius: var(--border-radius);
                            box-shadow: var(--shadow);
                            background: var(--bg-color);
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-size: 10px;
                            color: var(--primary-color);
                        }

                        /* Se for gamificado e estiver concluído */
                        .square.completed {
                            background-color: var(--primary-color);
                            color: white;
                        }
                        </style>
                    </style>
                </head>
                <body class="p-10">
                    <h1 class="text-3xl font-bold">{{customTitle}}</h1>
                    <p class="mt-4">{{motivationalPhrase}}</p>
                    <div class="box p-4 mt-10 {{boxStyle}}">
                        <p>Meta: ${goalData.getTitle()}</p>
                    </div>
                </body>
            </html>
        `;

        const template = handlebars.compile(htmlTemplate);
        const html = template({
            ...props,
            themeColor: props.themeColor === 'emerald' ? '#10b981' : props.themeColor,
            boxStyle: props.boxStyle === 'rounded' ? 'rounded-xl' : 'rounded-none'
        });

        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        
        try 
        {
            const page = await browser.newPage();
            
            await page.setContent(html, { waitUntil: 'networkidle0' });

            const pdfBuffer = await page.pdf({
                format: props.format as any,
                landscape: props.orientation === 'horizontal',
                printBackground: true,
                margin: { top: '20px', bottom: '20px', left: '20px', right: '20px' }
            });

            return Buffer.from(pdfBuffer);
        } finally {
            await browser.close();
        }
    }
}