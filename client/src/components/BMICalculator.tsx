import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator, Scale, Ruler } from "lucide-react";
import AnimalSelector, { type AnimalType } from "./AnimalSelector";
import BMIResult from "./BMIResult";

type BMICategory = "underweight" | "healthy" | "overweight" | "obese";

const animalBMIRanges: Record<AnimalType, { underweight: number; healthy: number; overweight: number }> = {
  dog: { underweight: 18, healthy: 25, overweight: 30 },
  cat: { underweight: 17, healthy: 24, overweight: 28 },
  bird: { underweight: 16, healthy: 22, overweight: 26 },
  rabbit: { underweight: 15, healthy: 20, overweight: 25 },
};

function calculateBMI(weight: number, height: number): number {
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
}

function getBMICategory(bmi: number, animalType: AnimalType): BMICategory {
  const ranges = animalBMIRanges[animalType];
  if (bmi < ranges.underweight) return "underweight";
  if (bmi < ranges.healthy) return "healthy";
  if (bmi < ranges.overweight) return "overweight";
  return "obese";
}

export default function BMICalculator() {
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalType | null>(null);
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<{ bmi: number; category: BMICategory } | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = () => {
    if (!selectedAnimal || !weight || !height) return;
    
    setIsCalculating(true);
    
    setTimeout(() => {
      const bmi = calculateBMI(parseFloat(weight), parseFloat(height));
      const category = getBMICategory(bmi, selectedAnimal);
      setResult({ bmi, category });
      setIsCalculating(false);
    }, 500);
  };

  const handleReset = () => {
    setSelectedAnimal(null);
    setWeight("");
    setHeight("");
    setResult(null);
  };

  const isFormValid = selectedAnimal && weight && height && parseFloat(weight) > 0 && parseFloat(height) > 0;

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
                Weight (kg)
              </Label>
              <Input
                id="weight"
                type="number"
                placeholder="Enter weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="rounded-xl text-lg"
                min="0"
                step="0.1"
                data-testid="input-weight"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="height" className="flex items-center gap-2">
                <Ruler className="w-4 h-4 text-primary" />
                Height/Length (cm)
              </Label>
              <Input
                id="height"
                type="number"
                placeholder="Enter height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="rounded-xl text-lg"
                min="0"
                step="0.1"
                data-testid="input-height"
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
