import { Goal } from "../../goal/entity/Goal.entity";
import { PdfConfiguration } from "../entity/pdfConfiguration.entity";

export interface PdfGeneratorGateway {
    generate(config: PdfConfiguration, goalData: Goal): Promise<Buffer>;
}