import { Goal } from "../../src/domain/goal/entity/Goal.entity";
import { PdfConfiguration } from "../../src/domain/pdfConfiguration/entity/pdfConfiguration.entity";
import type { PdfGeneratorGateway } from "../../src/domain/pdfConfiguration/gateway/pdfGenerator.gateway";

export class PdfGeneratorGatewayMock implements PdfGeneratorGateway {
    public generateCalled = false;
    public bufferToReturn = Buffer.from('mock-pdf-content');

    async generate(config: PdfConfiguration, goalData: Goal): Promise<Buffer> {
        this.generateCalled = true;
        return this.bufferToReturn;
    }
}
