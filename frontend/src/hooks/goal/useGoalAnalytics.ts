import { useCallback, useEffect, useState } from "react";
import { goalService } from "../../services/goal/goal.service";
import { useAuth } from "../auth/useAuth";

export type AnalyticsGoal = {
    id: string
    title: string
    targetAmount: number
    savedAmount: number
    progress: number
    deadline: string
    createdAt: string
}

export type AnalyticsTransaction = {
    id: string
    goalId: string
    goalTitle: string
    amount: number
    type: "DEPOSIT" | "WITHDRAW"
    createdAt: string
}

export type GoalAnalytics = {
    goals: AnalyticsGoal[]
    transactions: AnalyticsTransaction[]
    recentTransactions: AnalyticsTransaction[]
}

export const useGoalAnalytics = () => {
    const [analytics, setAnalytics] = useState<GoalAnalytics>({ goals: [], transactions: [], recentTransactions: [] });
    const [loading, setLoading] = useState(true);
    const { isAuthenticated, isLoading: authLoading } = useAuth();

    const fetchAnalytics = useCallback(async () => {
        if (!isAuthenticated) {
            setAnalytics({ goals: [], transactions: [], recentTransactions: [] });
            setLoading(false);
            return;
        }

        try {
            const response = await goalService.getGoalAnalytics();
            setAnalytics(response.data ?? { goals: [], transactions: [], recentTransactions: [] });
        } catch (error) {
            console.error("Erro ao buscar analytics:", error);
            setAnalytics({ goals: [], transactions: [], recentTransactions: [] });
        } finally {
            setLoading(false);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        if (!authLoading) {
            fetchAnalytics();
        }
    }, [fetchAnalytics, authLoading]);

    return { analytics, loading: loading || authLoading, refetch: fetchAnalytics };
};
