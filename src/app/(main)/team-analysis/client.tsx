"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { analyzeTeam, type TeamAnalysisOutput } from "@/ai/flows/team-analysis";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";

const formSchema = z.object({
  teamRoster: z.string().min(20, "Please provide more details about your roster."),
  leagueSettings: z.string().min(10, "Please provide more details about your league settings."),
  currentStandings: z.string().min(5, "Please describe your current standings."),
});

export function TeamAnalysisClient() {
  const [result, setResult] = useState<TeamAnalysisOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      teamRoster: "QB: Lamar Jackson (Recent scores: 22, 28, 19)\nRB: Bijan Robinson (15, 12, 18), Rhamondre Stevenson (8, 10, 14)\nWR: Tyreek Hill (35, 21, 28), Amon-Ra St. Brown (19, 22, 15)\nTE: Travis Kelce (12, 18, 14)",
      leagueSettings: "12-team, 0.5 PPR, 1QB, 2RB, 2WR, 1TE, 1FLEX, 6 bench",
      currentStandings: "3-1, 2nd place in my division",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await analyzeTeam(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to analyze team. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-8">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Team Analyzer</CardTitle>
              <CardDescription>Get an AI-powered breakdown of your fantasy team's strengths and weaknesses.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <FormField
                control={form.control}
                name="teamRoster"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Team Roster</FormLabel>
                    <FormControl>
                      <Textarea placeholder="List your players, positions, and recent scores..." {...field} rows={6} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="leagueSettings"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>League Settings</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., 12-team, 0.5 PPR, 1QB, 2RB..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentStandings"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current League Standings</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., 3-1, 2nd place..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Analyze My Team
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {loading && (
        <Card className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="ml-4 text-muted-foreground">Running the numbers on your team...</p>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Team Analysis Results</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg border bg-card text-card-foreground p-4">
                  <h3 className="text-sm font-medium text-muted-foreground">Projected Weekly Points</h3>
                  <p className="text-4xl font-bold text-primary">{result.projectedPoints.toFixed(2)}</p>
                </div>
                <div className="rounded-lg border bg-card text-card-foreground p-4">
                  <h3 className="text-sm font-medium text-muted-foreground">Playoff Probability</h3>
                  <p className="text-4xl font-bold">{(result.playoffProbability * 100).toFixed(0)}%</p>
                </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-2">Summary</h3>
              <p className="text-muted-foreground">{result.summary}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Positional Analysis</h3>
              <p className="text-muted-foreground">{result.positionalAnalysis}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Trade Suggestions</h3>
              <p className="text-muted-foreground">{result.tradeSuggestions}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Drop Suggestions</h3>
              <p className="text-muted-foreground">{result.dropSuggestions}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
