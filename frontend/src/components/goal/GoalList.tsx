import { GoalCard } from "./GoalCard";

export const GoalList = ({ goals, onDeleteSuccess }: any, ) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 p-4 mx-auto max-w-fit">
            {goals.map((goal: any) => (
                <GoalCard key={goal.id} goal={goal} onDeleteSuccess={onDeleteSuccess}/>
            ))}
        </div>
    );
}