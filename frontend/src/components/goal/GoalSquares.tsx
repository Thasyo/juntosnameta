import { useState, useMemo } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { useAddAmount } from "../../hooks/goal/useAddAmount";
import { useWithdrawAmount } from "../../hooks/goal/useWithdrawAmount";
import { toast } from "sonner";

type Step = {
  id: number;
  value: number;
  isSaved: boolean;
  isSelected: boolean;
};

export const GoalSquares = ({ goal, onSaveSuccess }: any) => {

    const { execute: addAmount, loading: isAdding } = useAddAmount();
    const { execute: withdrawAmount, loading: isWithdrawing } = useWithdrawAmount();
    const isLoading = isAdding || isWithdrawing;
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
        const step = steps[index];

        if (!step.isSelected) {
            const previousStepsSelected = steps.slice(0, index).every(s => s.isSelected);
            if (!previousStepsSelected) {
                toast.error("Você deve marcar os quadrados em ordem crescente.");
                return;
            }
        } else {
            const subsequentStepsUnselected = steps.slice(index + 1).every(s => !s.isSelected);
            if (!subsequentStepsUnselected) {
                toast.error("Você deve desmarcar os quadrados em ordem decrescente. Não desmarque, não perca o foco!");
                return;
            }
        }

        setSteps((prev) => {
            const updated = [...prev];
            updated[index] = { 
                ...updated[index], 
                isSelected: !updated[index].isSelected 
            };
            return updated;
        });
    }

    const handleSave = async(delta: number) => 
    {
        if (delta === 0) return;

        let result;
        if(delta > 0)
        {

            result = await addAmount(goal.data.id, Math.abs(delta));

        }else{

            result = await withdrawAmount(goal.data.id, Math.abs(delta));

        }

        if (result.success) {
            toast.success("Meta atualizada com sucesso!");
            onSaveSuccess();
        } else {
            toast.error("Erro ao atualizar a meta.");
        }

    };

    return (
        <div className="p-6 pb-32 bg-white rounded-xl shadow-sm border border-gray-100">
            
            {/* GRID */}
            <div className="flex justify-center w-full"> 
                <div className="grid grid-cols-[repeat(auto-fit,96px)] justify-center gap-3 mb-8 w-full">
                    {steps.map((step, index) => (
                        <button
                            key={step.id}
                            onClick={() => toggleStep(index)}
                            className={`
                            w-24 h-16 flex flex-col items-center justify-center rounded-lg border transition-all duration-200
                            ${step.isSelected 
                                ? "border-emerald-500 bg-emerald-50 text-emerald-700 scale-[1.03]" 
                                : "border-gray-200 bg-white text-gray-400 hover:border-gray-300 hover:scale-[1.02]"
                            }
                            `}
                        >
                            <span className="text-[10px] font-bold uppercase opacity-50">R$</span>
                            <span className="text-lg font-bold text-gray-700">{step.value}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* FLOATING BAR */}
            <div className={`
                fixed bottom-0 left-0 w-full z-50
                transition-all duration-300
                ${delta === 0 
                    ? 'translate-y-full opacity-0 pointer-events-none' 
                    : 'translate-y-0 opacity-100'
                }
            `}>
                <div className="backdrop-blur-md bg-white/80 border-t shadow-lg px-6 py-4">
                    <div className="max-w-5xl mx-auto flex items-center justify-between">

                        {/* TEXTO */}
                        <div className="text-sm">
                            {delta > 0 ? (
                                <>
                                    <span className="text-gray-600">Você vai guardar</span>{" "}
                                    <span className="font-bold text-lg text-emerald-600">
                                        R$ {delta.toFixed(2)}
                                    </span>
                                </>
                            ) : (
                                <>
                                    <span className="text-gray-600">Você vai retirar</span>{" "}
                                    <span className="font-bold text-lg text-red-500">
                                        R$ {Math.abs(delta).toFixed(2)}
                                    </span>
                                </>
                            )}
                        </div>

                        {/* BOTÃO */}
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <button 
                                    disabled={delta === 0}
                                    className={`
                                        px-8 py-2.5 rounded-lg font-semibold text-white transition-all
                                        ${delta > 0 
                                            ? 'bg-emerald-600 hover:bg-emerald-700' 
                                            : 'bg-red-500 hover:bg-red-600'
                                        }
                                        disabled:opacity-50
                                    `}
                                >
                                    Salvar
                                </button>
                            </AlertDialogTrigger>
                            
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>
                                        Confirmar alteração?
                                    </AlertDialogTitle>

                                    <AlertDialogDescription>
                                        Você está prestes a{" "}
                                        <strong>
                                            {delta > 0 ? "adicionar" : "remover"}
                                        </strong>{" "}
                                        <span className="text-emerald-600 font-bold">
                                            R$ {Math.abs(delta).toFixed(2)}
                                        </span>{" "}
                                        na sua meta.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>

                                <AlertDialogFooter>
                                    <AlertDialogCancel>
                                        Cancelar
                                    </AlertDialogCancel>

                                    <AlertDialogAction 
                                        onClick={() => handleSave(delta)}
                                        disabled={isLoading}
                                        className="bg-emerald-600 hover:bg-emerald-700 text-white"
                                    >
                                        {isLoading ? "Salvando..." : "Confirmar"}
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>

                    </div>
                </div>
            </div>
        </div>
    );
};