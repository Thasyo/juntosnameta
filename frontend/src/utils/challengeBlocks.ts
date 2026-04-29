export type ChallengeType =
    | "CLASSICO"
    | "CRESCENTE"
    | "DECRESCENTE"
    | "IMPAR"
    | "PAR"
    | "FIXO"
    | "FIBONACCI"
    | "ALEATORIO";

export type Block = {
    id: number;
    value: number;
    isSaved: boolean;
    isSelected: boolean;
};

// ─── Plan access utilities ────────────────────────────────────────────────────

export type PlanTier = "FREE" | "PRO" | "PREMIUM";

export const TYPE_REQUIRED_PLAN: Record<ChallengeType, PlanTier> = {
    CLASSICO:    "FREE",
    CRESCENTE:   "FREE",
    DECRESCENTE: "FREE",
    IMPAR:       "PRO",
    PAR:         "PRO",
    FIXO:        "PREMIUM",
    FIBONACCI:   "PREMIUM",
    ALEATORIO:   "PREMIUM",
};

const TIER_ORDER: PlanTier[] = ["FREE", "PRO", "PREMIUM"];

export function getUserTier(
    subscription: { planType: string; status: string } | null,
    role?: string | undefined
): PlanTier {
    if (role === "ADMIN") return "PREMIUM";
    if (!subscription || subscription.status !== "ACTIVE") return "FREE";
    if (subscription.planType === "PREMIUM") return "PREMIUM";
    if (subscription.planType === "PRO") return "PRO";
    return "FREE";
}

export function canUseChallengeType(userTier: PlanTier, type: ChallengeType): boolean {
    return TIER_ORDER.indexOf(userTier) >= TIER_ORDER.indexOf(TYPE_REQUIRED_PLAN[type]);
}

// Types that will be locked when downgrading from each plan
export const LOCKED_ON_DOWNGRADE: Record<PlanTier, ChallengeType[]> = {
    FREE:    [],
    PRO:     ["IMPAR", "PAR"],
    PREMIUM: ["IMPAR", "PAR", "FIXO", "FIBONACCI", "ALEATORIO"],
};

// ─────────────────────────────────────────────────────────────────────────────

export const CHALLENGE_LABELS: Record<ChallengeType, string> = {
    CLASSICO:   "Clássico",
    CRESCENTE:  "Crescente",
    DECRESCENTE: "Decrescente",
    IMPAR:      "Ímpar",
    PAR:        "Par",
    FIXO:       "Fixo",
    FIBONACCI:  "Fibonacci",
    ALEATORIO:  "Aleatório",
};

export const CHALLENGE_DESCRIPTIONS: Record<ChallengeType, string> = {
    CLASSICO:   "Blocos crescentes de R$1 em R$1 até o valor alvo (comportamento padrão).",
    CRESCENTE:  "1, 2, 3 … até o máximo, depois reinicia e repete.",
    DECRESCENTE: "Do máximo até 1, depois reinicia e repete.",
    IMPAR:      "Apenas números ímpares: 1, 3, 5 … até o máximo, repete.",
    PAR:        "Apenas números pares: 2, 4, 6 … até o máximo, repete.",
    FIXO:       "Todos os blocos valem o mesmo valor (o máximo definido).",
    FIBONACCI:  "Sequência de Fibonacci até o máximo, repete.",
    ALEATORIO:  "Ordem embaralhada de 1 até o máximo (determinística por meta).",
};

function getBaseSequence(type: ChallengeType, maxValue: number, seed: number): number[]
{
    switch (type) {
        case "CRESCENTE":
            return Array.from({ length: maxValue }, (_, i) => i + 1);

        case "DECRESCENTE":
            return Array.from({ length: maxValue }, (_, i) => maxValue - i);

        case "IMPAR": {
            const result: number[] = [];
            for (let n = 1; n <= maxValue; n += 2) result.push(n);
            return result;
        }

        case "PAR": {
            const result: number[] = [];
            for (let n = 2; n <= maxValue; n += 2) result.push(n);
            return result.length > 0 ? result : [maxValue];
        }

        case "FIXO":
            return [maxValue];

        case "FIBONACCI": {
            const fibs: number[] = [1, 1];
            while (true) {
                const next = fibs[fibs.length - 1] + fibs[fibs.length - 2];
                if (next > maxValue) break;
                fibs.push(next);
            }
            const unique = [...new Set(fibs)].filter(f => f <= maxValue);
            return unique.length > 0 ? unique : [1];
        }

        case "ALEATORIO": {
            const arr = Array.from({ length: maxValue }, (_, i) => i + 1);
            let state = seed;
            const rand = () => {
                state = ((state * 1664525 + 1013904223) | 0) >>> 0;
                return state / 4294967296;
            };
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(rand() * (i + 1));
                [arr[i], arr[j]] = [arr[j]!, arr[i]!];
            }
            return arr;
        }

        default:
            return [];
    }
}

function seedFromGoalId(goalId: string): number
{
    return goalId.split("").reduce((acc, c) => (acc + c.charCodeAt(0)) | 0, 0);
}

export function generateBlocks(
    type: ChallengeType,
    maxValue: number,
    targetAmount: number,
    alreadySaved: number,
    goalId: string = ""
): Block[]
{
    if (type === "CLASSICO") {
        return generateClassicBlocks(targetAmount, alreadySaved);
    }

    const blocks: Block[] = [];
    const seed = seedFromGoalId(goalId);
    const baseSeq = getBaseSequence(type, maxValue, seed);

    if (baseSeq.length === 0) return generateClassicBlocks(targetAmount, alreadySaved);

    let totalSoFar = 0;
    let seqIndex = 0;
    let blockId = 0;

    while (totalSoFar < targetAmount) {
        const rawValue = baseSeq[seqIndex % baseSeq.length]!;
        const remaining = targetAmount - totalSoFar;
        const value = Math.min(rawValue, remaining);
        const cumulativeAfter = totalSoFar + value;

        blocks.push({
            id: blockId++,
            value,
            isSaved: cumulativeAfter <= alreadySaved,
            isSelected: cumulativeAfter <= alreadySaved,
        });

        totalSoFar += value;
        seqIndex++;
    }

    return blocks;
}

function generateClassicBlocks(targetAmount: number, alreadySaved: number): Block[]
{
    const blocks: Block[] = [];
    let currentTotal = 0;
    let runningSum = 0;
    let nextValue = 1;

    while (currentTotal < targetAmount) {
        const value = currentTotal + nextValue > targetAmount
            ? targetAmount - currentTotal
            : nextValue;

        const isSaved = (runningSum + value) <= alreadySaved;

        blocks.push({
            id: nextValue,
            value,
            isSaved,
            isSelected: isSaved,
        });

        runningSum += value;
        currentTotal += value;
        nextValue++;
    }

    return blocks;
}
