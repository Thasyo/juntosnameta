import { useGoalsByUserId } from "../../hooks/goal/useGoalsByUserId";

export const Dashboard = () => {
    const userId = '2f66b28b-dc3c-4256-a425-9fd83a8997ed';
    const {goals, loading} = useGoalsByUserId(userId);

    if(loading)
    {
        return <div>Carregando...</div>
    }

    return (
        <div>
            <h1>Minhas Metas</h1>
            {goals.length === 0 ? (
                <p>Nenhuma meta criada ainda</p>
            ): (
                goals.map((goal) => (
                    <div key={goal.id}>
                        <h2>{goal.title}</h2>
                        <p>{goal.progress}%</p>
                    </div>
                ))
            )}
        </div>
    )
}