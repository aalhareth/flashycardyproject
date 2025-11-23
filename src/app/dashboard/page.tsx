import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const { userId } = await auth();
  
  // Redirect to home if not authenticated
  if (!userId) {
    redirect('/');
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold mb-4">
          Your Dashboard 📊
        </h1>
        <p className="text-muted-foreground text-lg">
          Welcome back! Ready to continue learning?
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Quick Study</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Jump into your most recent deck
              </p>
              <Button className="w-full">Start Studying</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Create Deck</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Add a new flashcard deck
              </p>
              <Button variant="outline" className="w-full">New Deck</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">My Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                View your learning statistics
              </p>
              <Button variant="outline" className="w-full">View Stats</Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your flashcard decks and progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <div className="text-4xl mb-4">🎯</div>
              <p>No decks yet! Create your first flashcard deck to get started.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Study Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="space-y-2">
                <div className="text-2xl font-bold">0</div>
                <div className="text-sm text-muted-foreground">Total Decks</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold">0</div>
                <div className="text-sm text-muted-foreground">Cards Studied</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold">0</div>
                <div className="text-sm text-muted-foreground">Study Streak</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold">0%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
