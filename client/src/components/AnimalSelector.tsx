import { cn } from "@/lib/utils";
import dogIcon from "@assets/generated_images/cute_pixar-style_dog_icon.png";
import catIcon from "@assets/generated_images/cute_pixar-style_cat_icon.png";
import birdIcon from "@assets/generated_images/cute_pixar-style_bird_icon.png";
import rabbitIcon from "@assets/generated_images/cute_pixar-style_rabbit_icon.png";

export type AnimalType = "dog" | "cat" | "bird" | "rabbit";

interface AnimalOption {
  type: AnimalType;
  name: string;
  icon: string;
  color: string;
}

const animals: AnimalOption[] = [
  { type: "dog", name: "Dog", icon: dogIcon, color: "bg-amber-50 dark:bg-amber-900/20" },
  { type: "cat", name: "Cat", icon: catIcon, color: "bg-pink-50 dark:bg-pink-900/20" },
  { type: "bird", name: "Bird", icon: birdIcon, color: "bg-sky-50 dark:bg-sky-900/20" },
  { type: "rabbit", name: "Rabbit", icon: rabbitIcon, color: "bg-violet-50 dark:bg-violet-900/20" },
];

interface AnimalSelectorProps {
  selected: AnimalType | null;
  onSelect: (animal: AnimalType) => void;
}

export default function AnimalSelector({ selected, onSelect }: AnimalSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {animals.map((animal) => {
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
            <img 
              src={animal.icon} 
              alt={animal.name} 
              className="w-16 h-16 object-contain rounded-xl"
            />
            <span className="font-medium text-sm">{animal.name}</span>
          </button>
        );
      })}
    </div>
  );
}
