import { TopNavigation } from "@/components/layout/top-navigation";
import { BottomNavigation } from "@/components/layout/bottom-navigation";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <TopNavigation />
      
      <main className="max-w-4xl mx-auto px-4 py-6 pb-24">
        <h1 className="text-3xl font-bold text-foreground mb-6">Admin Dashboard</h1>
        <p className="text-muted-foreground">Admin dashboard for managing applications and inquiries.</p>
      </main>

      <BottomNavigation />
    </div>
  );
}