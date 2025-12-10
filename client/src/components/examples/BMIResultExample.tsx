import BMIResult from "../BMIResult";

export default function BMIResultExample() {
  return (
    <div className="space-y-4 max-w-md">
      <BMIResult bmi={22.5} category="healthy" animalType="dog" />
    </div>
  );
}
