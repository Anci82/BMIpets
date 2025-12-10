import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Heart, AlertCircle, CheckCircle, Scale } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AnimalType } from "./AnimalSelector";

interface BMIResultProps {
  bmi: number;
  category: "underweight" | "healthy" | "overweight" | "obese";
  animalType: AnimalType;
}

const categoryConfig = {
  underweight: {
    color: "text-sky-600 dark:text-sky-400",
    bgColor: "bg-sky-100 dark:bg-sky-900/30",
    icon: AlertCircle,
    title: "A Little Light",
    message: "Your buddy might need some extra treats!",
    progressColor: "bg-sky-500",
  },
  healthy: {
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    icon: CheckCircle,
    title: "Purrfect Weight!",
    message: "Your furry friend is doing great!",
    progressColor: "bg-emerald-500",
  },
  overweight: {
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
    icon: Scale,
    title: "A Little Fluffy",
    message: "Time for some extra walkies!",
    progressColor: "bg-amber-500",
  },
  obese: {
    color: "text-rose-600 dark:text-rose-400",
    bgColor: "bg-rose-100 dark:bg-rose-900/30",
    icon: Heart,
    title: "Extra Cuddly",
    message: "Let's chat with the vet about a healthy plan!",
    progressColor: "bg-rose-500",
  },
};

const animalMessages = {
  dog: { healthy: "Woof! Looking great!", action: "more fetch" },
  cat: { healthy: "Meow! Purrfectly fit!", action: "more playtime" },
  bird: { healthy: "Tweet! Flying high!", action: "more flying" },
  rabbit: { healthy: "Hop! Bouncing well!", action: "more hopping" },
};

export default function BMIResult({ bmi, category, animalType }: BMIResultProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;
  const animalMsg = animalMessages[animalType];
  
  const getProgressValue = () => {
    if (bmi < 15) return 15;
    if (bmi > 40) return 95;
    return ((bmi - 15) / 25) * 80 + 10;
  };

  return (
    <Card className={cn("p-6 rounded-3xl border-2", config.bgColor)} data-testid="card-bmi-result">
      <div className="flex flex-col items-center text-center gap-4">
        <div className={cn("p-4 rounded-full", config.bgColor)}>
          <Icon className={cn("w-12 h-12", config.color)} />
        </div>
        
        <div>
          <h3 className={cn("text-2xl font-semibold mb-1", config.color)} data-testid="text-bmi-title">
            {config.title}
          </h3>
          <p className="text-muted-foreground" data-testid="text-bmi-message">
            {category === "healthy" ? animalMsg.healthy : config.message}
          </p>
        </div>

        <div className="w-full space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Underweight</span>
            <span>Healthy</span>
            <span>Overweight</span>
          </div>
          <div className="relative h-3 bg-muted rounded-full overflow-hidden">
            <div 
              className={cn("absolute h-full rounded-full transition-all duration-500", config.progressColor)}
              style={{ width: `${getProgressValue()}%` }}
            />
          </div>
        </div>

        <div className="bg-card rounded-2xl p-4 w-full">
          <p className="text-sm text-muted-foreground mb-1">BMI Score</p>
          <p className={cn("text-4xl font-bold", config.color)} data-testid="text-bmi-value">
            {bmi.toFixed(1)}
          </p>
        </div>

        {category !== "healthy" && (
          <p className="text-sm text-muted-foreground">
            Try adding {animalMsg.action} to their routine!
          </p>
        )}
      </div>
    </Card>
  );
}
