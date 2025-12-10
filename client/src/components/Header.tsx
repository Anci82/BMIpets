import { Heart } from "lucide-react";

export default function Header() {
  return (
    <header className="text-center py-8">
      <div className="flex items-center justify-center gap-2 mb-2">
        <Heart className="w-8 h-8 text-primary fill-primary" />
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground" data-testid="text-header-title">
          Pet BMI Calculator
        </h1>
        <Heart className="w-8 h-8 text-primary fill-primary" />
      </div>
      <p className="text-muted-foreground text-lg" data-testid="text-header-subtitle">
        Keep Your Furry Friends Healthy!
      </p>
    </header>
  );
}
