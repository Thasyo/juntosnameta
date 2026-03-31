import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Calendar as CalendarIcon } from "lucide-react"
import { cn } from "../../utils/cn"
import { Calendar } from "../ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import {Loader2, DiamondPlus } from "lucide-react"
import { useCreateGoal } from "../../hooks/goal/useCreateGoal"

import { Button } from "../ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../ui/field"
import { Input } from "../ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
} from "../ui/input-group"
import { goalSchema, type GoalFormValues } from "../../services/validations/goalSchema"

export function CreateGoalModal({ refetch, userId }: { refetch: () => void, userId: string }) 
{
    const [open, setOpen] = React.useState(false)
    const { execute: createGoal } = useCreateGoal();

    const form = useForm<GoalFormValues>({
        resolver: zodResolver(goalSchema) as any, 
        defaultValues: {
            title: "",
            description: "",
            targetAmount: 0,
            deadline: undefined,
            userID: userId, 
        },
    })

    const onSubmit = async(data: z.infer<typeof goalSchema>) =>
    {
        try 
        {

            const payload = {
                ...data,
                userID: userId,
                deadline: new Date(data.deadline).toISOString(), 
            }
            
            const result = await createGoal(payload);


            if(result.success)
            {
                toast.success("Meta criada com sucesso.")
            }

            form.reset();
            setOpen(false);
            refetch();
        } catch (error) {
            toast.error("Erro ao criar meta.")
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
            <Button className="bg-green-600 text-white p-2 flex justify-center items-center hover:shadow-green-200 shadow-2xs hover:bg-green-700">
                <DiamondPlus />
                Nova Meta
            </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-106.25">
            <DialogHeader>
                <DialogTitle>Criar Nova Meta</DialogTitle>
            </DialogHeader>

            <DialogDescription>
                Dê o primeiro passo para consquistar os seus sonhos!
            </DialogDescription>

            <form id="create-goal-form" onSubmit={form.handleSubmit(onSubmit)}>
                <FieldGroup>
                    <Controller
                        name="title"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>O que você quer conquistar?</FieldLabel>
                                <Input {...field} placeholder="Ex: Reserva de Emergência" />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    <Controller
                        name="description"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Descrição</FieldLabel>
                                <Input {...field} placeholder="Detalhe seu objetivo..." />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    <Controller
                        name="targetAmount"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Valor Alvo</FieldLabel>
                                <InputGroup>
                                    <InputGroupAddon className="mr-2">
                                        <InputGroupText>R$</InputGroupText>
                                    </InputGroupAddon>
                                    <Input 
                                        {...field} 
                                        type="number" 
                                        onChange={(e) => field.onChange(e.target.value)} 
                                    />
                                </InputGroup>
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    

                    <Controller
                        name="deadline"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Prazo Final</FieldLabel>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                            "w-full justify-start text-left font-normal",
                                            !field.value && "text-muted-foreground",
                                            fieldState.invalid && "border-destructive"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {field.value ? format(field.value, "PPP", { locale: ptBR }) : <span>Selecione uma data</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={field.value}
                                            onSelect={field.onChange}
                                            disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                            locale={ptBR}
                                        />
                                    </PopoverContent>
                                </Popover>
                                <FieldDescription>Quando você pretende atingir essa meta?</FieldDescription>
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />
                </FieldGroup>
            </form>

            <div className="flex justify-end gap-3 mt-4">
            <Button 
                type="button" 
                variant="outline" 
                onClick={() => {
                    form.reset()
                    setOpen(false)
                }}
            >
                Cancelar
            </Button>
            <Button 
                type="submit" 
                form="create-goal-form" 
                className="bg-[#00a34c] hover:bg-[#008a40]"
                disabled={form.formState.isSubmitting}
            >
                {form.formState.isSubmitting ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Salvando...
                </>
                ) : (
                    "Criar Meta"
                )}
            </Button>
            </div>
        </DialogContent>
        </Dialog>
    )
}