import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Master Any Subject with <br />
          <span className="text-primary">Flashy Cards</span> 🃏
        </h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
          The smartest way to learn and retain information using AI-powered flashcards 
          and spaced repetition algorithms.
        </p>
      </div>

      {/* For Signed Out Users - Landing Page */}
      <SignedOut>
        <div className="max-w-4xl mx-auto space-y-12">
          {/* CTA Section */}
          <div className="text-center space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <SignUpButton mode="modal">
                <Button size="lg" className="text-lg px-8 py-6">
                  Start Learning Free
                </Button>
              </SignUpButton>
              <SignInButton mode="modal">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  Sign In
                </Button>
              </SignInButton>
            </div>
            <p className="text-sm text-muted-foreground">
              Join thousands of learners improving their knowledge every day
            </p>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="text-4xl mb-4">📚</div>
                <CardTitle>Create Custom Decks</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Organize your flashcards into custom decks for any subject. 
                  From languages to science, we've got you covered.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="text-4xl mb-4">🧠</div>
                <CardTitle>Smart Learning System</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  AI-powered spaced repetition ensures you review cards 
                  at the optimal time for maximum retention.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="text-4xl mb-4">📊</div>
                <CardTitle>Track Your Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Monitor your learning journey with detailed analytics, 
                  streaks, and performance insights.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* Benefits Section */}
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Why Choose Flashy Cards?</CardTitle>
              <CardDescription>
                Built for students, professionals, and lifelong learners
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold">✨ Smart & Adaptive</h3>
                  <p className="text-sm text-muted-foreground">
                    Our algorithm adapts to your learning pace and focuses on cards you need to review.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold">🚀 Fast & Efficient</h3>
                  <p className="text-sm text-muted-foreground">
                    Study anywhere, anytime with our lightning-fast interface and offline support.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold">📱 Cross-Platform</h3>
                  <p className="text-sm text-muted-foreground">
                    Seamlessly sync your progress across all your devices.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold">🔒 Secure & Private</h3>
                  <p className="text-sm text-muted-foreground">
                    Your data is encrypted and secure. Focus on learning, not privacy concerns.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SignedOut>

      {/* For Signed In Users - Quick Access to Dashboard */}
      <SignedIn>
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Welcome back! 👋</CardTitle>
              <CardDescription>
                Ready to continue your learning journey?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/dashboard">
                <Button size="lg" className="text-lg px-8 py-6 w-full">
                  Go to Dashboard
                </Button>
              </Link>
              <p className="text-sm text-muted-foreground">
                Access your decks, track progress, and continue studying
              </p>
            </CardContent>
          </Card>
        </div>
      </SignedIn>
    </div>
  );
}
