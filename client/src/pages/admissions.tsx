import { TopNavigation } from "@/components/layout/top-navigation";
import { BottomNavigation } from "@/components/layout/bottom-navigation";

export default function Admissions() {
  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />
      
      <main className="max-w-4xl mx-auto px-4 py-6 pb-24">
        <h1 className="text-3xl font-bold text-foreground mb-6">Admissions</h1>
        <p className="text-muted-foreground">Admissions information will be displayed here.</p>
      </main>

      <BottomNavigation />
    </div>
  );
}