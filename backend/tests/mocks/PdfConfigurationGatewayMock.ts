import { PdfConfiguration } from "../../src/domain/pdfConfiguration/entity/pdfConfiguration.entity";
import type { PdfConfigurationGateway } from "../../src/domain/pdfConfiguration/gateway/pdfConfiguration.gateway";

export class PdfConfigurationGatewayMock implements PdfConfigurationGateway {
    public saveCalled = false;
    public saveCalledWith: PdfConfiguration | null = null;
    public configToReturn: PdfConfiguration | null = null;

    async save(config: PdfConfiguration): Promise<void> {
        this.saveCalled = true;
        this.saveCalledWith = config;
    }

    async findByGoalId(goalId: string): Promise<PdfConfiguration | null> {
        return this.configToReturn;
    }
}
