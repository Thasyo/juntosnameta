import type { ChallengeType } from "../../utils/challengeBlocks";

export interface Goal {
    id: string,
    title: string,
    description: string,
    targetAmount: number,
    savedAmount: number,
    deadline: string,
    createdAt: string,
    progress: number,
    challengeType: ChallengeType,
    maxBlockValue?: number
}
