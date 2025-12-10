import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="text-center py-8 text-muted-foreground">
      <div className="flex items-center justify-center gap-2 text-sm">
        <span>Made with</span>
        <Heart className="w-4 h-4 text-primary fill-primary" />
        <span>for pet lovers</span>
      </div>
      <p className="text-xs mt-2 max-w-md mx-auto" data-testid="text-footer-disclaimer">
        For fun and general guidance only - please consult your vet for professional advice!
      </p>
    </footer>
  );
}
