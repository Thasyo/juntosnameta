import { PdfConfiguration } from "../entity/pdfConfiguration.entity";

export interface PdfConfigurationGateway {
    save(config: PdfConfiguration): Promise<void>;
    findByGoalId(goalId: string): Promise<PdfConfiguration | null>;
}