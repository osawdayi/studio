"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { draftRecommendation, type DraftRecommendationOutput } from "@/ai/flows/draft-recommendation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles, UserCheck } from "lucide-react";

const formSchema = z.object({
  currentPick: z.coerce.number().min(1, "Pick number must be at least 1."),
  leagueSettings: z.string().min(10, "Please provide more details about your league settings."),
  opponentPicks: z.string().min(1, "Please list the opponent picks."),
});

export function DraftRecommendationClient() {
  const [result, setResult] = useState<DraftRecommendationOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentPick: 5,
      leagueSettings: "12-team, 0.5 PPR, 1QB, 2RB, 2WR, 1TE, 1FLEX",
      opponentPicks: "1. C. McCaffrey, 2. J. Jefferson, 3. T. Hill, 4. A. St. Brown",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await draftRecommendation(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get recommendations. Please try again.",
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
              <CardTitle>Draft Recommendation</CardTitle>
              <CardDescription>Get real-time AI-powered recommendations for your fantasy draft.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <FormField
                control={form.control}
                name="currentPick"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Current Pick #</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 5" {...field} />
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
                      <Textarea placeholder="e.g., 12-team, 0.5 PPR, 1QB, 2RB, 2WR, 1TE, 1FLEX" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="opponentPicks"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Picks Made So Far (comma-separated)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., C. McCaffrey, J. Jefferson, T. Hill..." {...field} />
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
                Get Recommendations
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {loading && (
        <Card className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="ml-4 text-muted-foreground">Finding the best pick for you...</p>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Draft Recommendations</CardTitle>
            <CardDescription>Top 3 player recommendations for your current pick.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {result.playerRecommendations.map((player, index) => (
                <Card key={index} className="flex flex-col items-center justify-center p-6 text-center">
                  <UserCheck className="w-10 h-10 text-primary mb-2" />
                  <p className="font-bold text-lg">{index + 1}. {player}</p>
                </Card>
              ))}
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Projected Team Strength</h3>
              <div className="text-3xl font-bold text-primary">{result.projectedTeamStrength}</div>
            </div>
             <div>
              <h3 className="font-semibold text-lg mb-2">Reasoning</h3>
              <p className="text-muted-foreground">{result.reasoning}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
