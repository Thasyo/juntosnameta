import { Trash2, Target, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Link } from "react-router-dom";

export type GoalCardProps = {
  goal: {
    id: string;
    title: string;
    targetAmount: number;
    savedAmount: number;
    progress: number;
  };
};

export const GoalCard = ({ goal }: GoalCardProps) => {
  return (
    <div className="group p-7 border rounded-2xl shadow-sm bg-card text-card-foreground w-full max-w-100 transition-all hover:shadow-md shadow-green-200">
      <div className="flex justify-between items-start mb-2 gap-7">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">{goal.title}</h2>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive h-8 w-8">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
        <div className="flex items-center gap-1">
          <Target className="h-4 w-4" />
          <span>R$ {goal.targetAmount.toLocaleString('pt-BR')}</span>
        </div>
      </div>

      <div className="flex justify-between items-end mb-2 gap-7">
        <span className="text-sm font-medium text-slate-600">Guardado</span>
        <span className="text-lg font-bold text-emerald-600">
          R$ {goal.savedAmount.toLocaleString('pt-BR')}
        </span>
      </div>

      <div className="space-y-4">
        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
          <Progress style={{ width: `${goal.progress}%` }} className="bg-emerald-500 h-full rounded-full transition-all duration-500" />
        </div>

        <Link to={`/goals/${goal.id}`}>
          <Button 
            variant="link" 
            className="p-0 h-auto text-emerald-600 hover:text-emerald-700 font-semibold flex items-center gap-2"
          >
            Ver tabela <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
};