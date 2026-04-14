import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { DownloadPdfUseCase } from "../../../../../usecases/pdfConfiguration/downloadPdf.usecase";

export class DownloadPdfRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: DownloadPdfUseCase
    ){}

    public static create(usecase: DownloadPdfUseCase): DownloadPdfRoute
    {
        return new DownloadPdfRoute(
            `/pdf/download/:goalId`,
            HttpMethod.GET, 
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
                const userId = (request as any).userId;

                const goalId = Array.isArray(id) ? id[0] : id;

                if (!goalId)
                {
                    response.status(400).json({
                        message: "ID da meta é obrigatório." 
                    });
                    return;
                }

                const { pdfBuffer, fileName } = await this.usecase.execute({ goalId, userId });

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
                    message: error instanceof Error ? error.message : "Erro ao gerar download do PDF."
                });
            }
        };
    }
}