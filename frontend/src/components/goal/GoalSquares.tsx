import { useState, useMemo } from "react";

type Step = {
  id: number;
  value: number;
  isSaved: boolean;
  isSelected: boolean;
};

export const GoalSquares = ({ goal }: any) => {

    const savedAmountFromDB = goal.data.savedAmount || 0;
    const targetAmount = goal.data.targetAmount;
    const [steps, setSteps] = useState<Step[]>(() =>
        generateSteps(targetAmount, savedAmountFromDB)
    );

    function generateSteps(target: number, alreadySaved: number): Step[]
    {
        const steps: Step[] = [];
        let currentTotal = 0;
        let runningSum = 0;
        let nextValue = 1;

        while (currentTotal < target) 
        {
            const value = currentTotal + nextValue > target ? target - currentTotal : nextValue;
            
            const isSaved = (runningSum + value) <= alreadySaved;

            steps.push({
                id: nextValue,
                value: value,
                isSaved: isSaved,
                isSelected: isSaved,
            });

            runningSum += value;
            currentTotal += value;
            nextValue++;
        }

        return steps;
    }

    const delta = useMemo(() => 
    {
        const currentTotalSelected = steps
        .filter(s => s.isSelected)
        .reduce((acc, s) => acc + s.value, 0);
        
        return currentTotalSelected - savedAmountFromDB;
    }, [steps, savedAmountFromDB]);

    const toggleStep = (index: number) => 
    {
        setSteps((prev) => {
            const updated = [...prev];
            updated[index] = { 
                ...updated[index], 
                isSelected: !updated[index].isSelected 
            };
            return updated;
        });
    }

    return (
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-center w-full"> 
                <div className="grid grid-cols-[repeat(auto-fit,96px)] justify-center gap-3 mb-8 w-full">
                    {steps.map((step, index) => (
                        <button
                            key={step.id}
                            onClick={() => toggleStep(index)}
                            className={`
                            w-24 h-16 flex flex-col items-center justify-center rounded-lg border transition-all
                            ${step.isSelected 
                                ? "border-emerald-500 bg-emerald-50 text-emerald-700" 
                                : "border-gray-200 bg-white text-gray-400 hover:border-gray-300"
                            }
                            `}
                        >
                            <span className="text-[10px] font-bold uppercase opacity-50">R$</span>
                            <span className="text-lg font-bold text-gray-700">{step.value}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-between border-t pt-6">
                <div className="text-sm text-gray-600">
                    Alteração: <span className={`font-bold text-base ${delta >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                        R$ {delta.toFixed(2)}
                    </span>
                </div>

                <button className="bg-[#00a36d] hover:bg-[#008f5f] text-white px-10 py-2.5 rounded-lg font-semibold transition-colors">
                    Salvar
                </button>
            </div>
        </div>
    );
};