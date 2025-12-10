import { Dog, Cat, Bird, Rabbit } from "lucide-react";
import { cn } from "@/lib/utils";

export type AnimalType = "dog" | "cat" | "bird" | "rabbit";

interface AnimalOption {
  type: AnimalType;
  name: string;
  icon: typeof Dog;
  color: string;
}

const animals: AnimalOption[] = [
  { type: "dog", name: "Dog", icon: Dog, color: "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400" },
  { type: "cat", name: "Cat", icon: Cat, color: "bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400" },
  { type: "bird", name: "Bird", icon: Bird, color: "bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400" },
  { type: "rabbit", name: "Rabbit", icon: Rabbit, color: "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400" },
];

interface AnimalSelectorProps {
  selected: AnimalType | null;
  onSelect: (animal: AnimalType) => void;
}

export default function AnimalSelector({ selected, onSelect }: AnimalSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {animals.map((animal) => {
        const Icon = animal.icon;
        const isSelected = selected === animal.type;
        return (
          <button
            key={animal.type}
            onClick={() => onSelect(animal.type)}
            data-testid={`button-animal-${animal.type}`}
            className={cn(
              "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl transition-all duration-200",
              animal.color,
              isSelected
                ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-105"
                : "hover:scale-102 hover-elevate active-elevate-2"
            )}
          >
            <Icon className="w-10 h-10" />
            <span className="font-medium text-sm">{animal.name}</span>
          </button>
        );
      })}
    </div>
  );
}
