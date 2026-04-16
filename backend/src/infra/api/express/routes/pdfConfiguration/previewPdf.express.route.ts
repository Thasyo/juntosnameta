import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { PreviewPdfUseCase } from "../../../../../usecases/pdfConfiguration/previewPdf.usecase";

export class PreviewPdfRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: PreviewPdfUseCase
    ){}

    public static create(usecase: PreviewPdfUseCase): PreviewPdfRoute
    {
        return new PreviewPdfRoute(
            `/pdf/preview/:goalId`,
            HttpMethod.POST,
            usecase
        );
    }

    public getPath(): string 
    { 
        return this.path; 
    }

    public getHttpMethod(): HttpMethod
    { 
        return this.method; 
    }

    public getHandler()
    {
        return async (request: Request, response: Response) => 
        {
            try 
            {
                const { goalId: id } = request.params;
                const pdfConfig = request.body;
                const userId = (request as any).userId;

                const goalId = Array.isArray(id) ? id[0] : id;

                console.log(goalId, pdfConfig);

                if (!goalId || !pdfConfig)
                {
                    response.status(400).json({
                        message: "Erro nas informações enviadas para gerar preview do PDF." 
                    });
                    return;
                }

                const { pdfBuffer, fileName } = await this.usecase.execute({ goalId, pdfConfig, userId });

                response.setHeader("Content-Type", "application/pdf");
                response.setHeader(
                    "Content-Disposition",
                    `attachment; filename=${fileName}`
                );
                response.setHeader("Content-Length", pdfBuffer.length);
                
                response.status(200).send(pdfBuffer);
            } catch (error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : "Erro ao gerar preview do PDF."
                });
            }
        };
    }
}