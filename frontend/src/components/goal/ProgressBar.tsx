export const ProgressBar = ({ goal }: any) => {
    return (
        <div>
        <p className="text-sm mb-1">
            {goal.data.progress.toFixed(2)}% Concluído
        </p>

        <div className="w-full bg-gray-200 h-3 rounded">
            <div
                className="bg-green-500 h-3 rounded"
                style={{ width: `${goal.data.progress}%` }}
            />
        </div>
        </div>
    );
};