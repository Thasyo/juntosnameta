import type { Request, Response } from "express";
import { HttpMethod, type Route } from "../route";
import { CreatePdfOrderUseCase, CreatePdfOrderInputDto } from "../../../../../usecases/pdfConfiguration/createPdfOrder.usecase";

export class CreatePdfOrderRoute implements Route
{
    private constructor(
        private readonly path: string,
        private readonly method: HttpMethod,
        private readonly usecase: CreatePdfOrderUseCase
    ){}

    public static create(usecase: CreatePdfOrderUseCase): CreatePdfOrderRoute
    {
        return new CreatePdfOrderRoute(
            `/pdf/checkout`,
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
                const userId = (request as any).userId;
                const input: CreatePdfOrderInputDto = {
                    ...request.body,
                    userId
                };

                const output = await this.usecase.execute(input);

                response.status(200).json({
                    success: true,
                    data: { checkoutUrl: output.checkoutUrl }
                });

            } catch (error) {
                response.status(400).json({
                    success: false,
                    message: error instanceof Error ? error.message : "Erro ao iniciar processo de pagamento."
                });
            }
        };
    }
}