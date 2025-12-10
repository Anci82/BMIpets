import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator, Scale, Calendar } from "lucide-react";
import AnimalSelector, { type AnimalType } from "./AnimalSelector";
import BMIResult from "./BMIResult";

type BMICategory = "underweight" | "healthy" | "overweight" | "obese";

interface WeightRange {
  min: number;
  max: number;
}

const animalIdealWeights: Record<AnimalType, Record<string, WeightRange>> = {
  dog: {
    puppy: { min: 2, max: 8 },
    young: { min: 8, max: 25 },
    adult: { min: 10, max: 35 },
    senior: { min: 8, max: 30 },
  },
  cat: {
    kitten: { min: 0.5, max: 2 },
    young: { min: 2, max: 4 },
    adult: { min: 3.5, max: 5.5 },
    senior: { min: 3, max: 5 },
  },
  bird: {
    baby: { min: 0.02, max: 0.05 },
    young: { min: 0.03, max: 0.08 },
    adult: { min: 0.025, max: 0.1 },
    senior: { min: 0.02, max: 0.08 },
  },
  rabbit: {
    baby: { min: 0.3, max: 1 },
    young: { min: 1, max: 2.5 },
    adult: { min: 2, max: 5 },
    senior: { min: 1.8, max: 4.5 },
  },
};

function getAgeCategory(age: number, animalType: AnimalType): string {
  if (animalType === "dog") {
    if (age < 1) return "puppy";
    if (age < 3) return "young";
    if (age < 8) return "adult";
    return "senior";
  }
  if (animalType === "cat") {
    if (age < 1) return "kitten";
    if (age < 3) return "young";
    if (age < 10) return "adult";
    return "senior";
  }
  if (animalType === "bird") {
    if (age < 1) return "baby";
    if (age < 3) return "young";
    if (age < 8) return "adult";
    return "senior";
  }
  if (age < 0.5) return "baby";
  if (age < 1) return "young";
  if (age < 5) return "adult";
  return "senior";
}

function calculateHealthScore(weight: number, age: number, animalType: AnimalType): { score: number; category: BMICategory } {
  const ageCategory = getAgeCategory(age, animalType);
  const idealRange = animalIdealWeights[animalType][ageCategory];
  
  const midPoint = (idealRange.min + idealRange.max) / 2;
  const score = (weight / midPoint) * 20;
  
  if (weight < idealRange.min * 0.85) {
    return { score, category: "underweight" };
  }
  if (weight >= idealRange.min && weight <= idealRange.max) {
    return { score, category: "healthy" };
  }
  if (weight > idealRange.max && weight <= idealRange.max * 1.2) {
    return { score, category: "overweight" };
  }
  if (weight < idealRange.min) {
    return { score, category: "underweight" };
  }
  return { score, category: "obese" };
}

export default function BMICalculator() {
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalType | null>(null);
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [result, setResult] = useState<{ bmi: number; category: BMICategory } | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = () => {
    if (!selectedAnimal || !weight || !age) return;
    
    setIsCalculating(true);
    
    setTimeout(() => {
      const { score, category } = calculateHealthScore(
        parseFloat(weight), 
        parseFloat(age), 
        selectedAnimal
      );
      setResult({ bmi: score, category });
      setIsCalculating(false);
    }, 500);
  };

  const handleReset = () => {
    setSelectedAnimal(null);
    setWeight("");
    setAge("");
    setResult(null);
  };

  const isFormValid = selectedAnimal && weight && age && parseFloat(weight) > 0 && parseFloat(age) >= 0;

  const getWeightPlaceholder = () => {
    if (!selectedAnimal) return "Enter weight";
    switch (selectedAnimal) {
      case "dog": return "e.g., 15";
      case "cat": return "e.g., 4.5";
      case "bird": return "e.g., 0.05";
      case "rabbit": return "e.g., 2.5";
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 rounded-3xl">
        <div className="space-y-6">
          <div>
            <Label className="text-base font-medium mb-3 block">
              What type of pet do you have?
            </Label>
            <AnimalSelector selected={selectedAnimal} onSelect={setSelectedAnimal} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="weight" className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-primary" />
                Current Weight (kg)
              </Label>
              <Input
                id="weight"
                type="number"
                placeholder={getWeightPlaceholder()}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="rounded-xl text-lg"
                min="0"
                step="0.1"
                data-testid="input-weight"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="age" className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                Age (years)
              </Label>
              <Input
                id="age"
                type="number"
                placeholder="e.g., 3"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="rounded-xl text-lg"
                min="0"
                step="0.1"
                data-testid="input-age"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleCalculate}
              disabled={!isFormValid || isCalculating}
              className="flex-1 rounded-xl text-lg py-6"
              size="lg"
              data-testid="button-calculate"
            >
              <Calculator className="w-5 h-5 mr-2" />
              {isCalculating ? "Calculating..." : "Check My Pet's Health!"}
            </Button>
            
            {result && (
              <Button
                onClick={handleReset}
                variant="outline"
                className="rounded-xl"
                size="lg"
                data-testid="button-reset"
              >
                Start Over
              </Button>
            )}
          </div>
        </div>
      </Card>

      {result && selectedAnimal && (
        <BMIResult
          bmi={result.bmi}
          category={result.category}
          animalType={selectedAnimal}
        />
      )}
    </div>
  );
}
