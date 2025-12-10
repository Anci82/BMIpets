import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BMICalculator from "@/components/BMICalculator";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      <div className="max-w-2xl mx-auto px-4">
        <Header />
        <main className="pb-8">
          <BMICalculator />
        </main>
        <Footer />
      </div>
    </div>
  );
}
