export const GoalHeader = ({ goal }: any) => {
    return (
        <div className="flex justify-between items-start">
        <div>
            <h1 className="text-2xl font-bold">{goal.data.title}</h1>
            <p className="text-gray-600">
            Meta: R$ {goal.data.targetAmount}
            </p>
        </div>

        <div className="bg-green-100 text-green-700 p-4 rounded-lg">
            <p className="text-sm">Total Guardado</p>
            <p className="text-xl font-bold">
            R$ {goal.data.savedAmount}
            </p>
        </div>
        </div>
    );
};