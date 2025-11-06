"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { weeklyLineupOptimization, type WeeklyLineupOptimizationOutput } from "@/ai/flows/weekly-lineup-optimization";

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
import { Loader2, Sparkles, Trophy } from "lucide-react";
import { players } from "@/lib/data";

const formSchema = z.object({
  teamRoster: z.string().min(1, "Please provide your team roster."),
  rosterRequirements: z.string().min(1, "Please provide your roster requirements."),
});

const defaultRoster = players.map(p => ({
    playerName: p.name,
    position: p.position,
    matchup: p.matchup,
    injuryStatus: 'Healthy',
    byeWeek: false,
    predictedPoints: p.projectedPoints
}));

const defaultRequirements = {
  QB: 1, RB: 2, WR: 2, TE: 1, FLEX: 1
};

export function LineupOptimizationClient() {
  const [result, setResult] = useState<WeeklyLineupOptimizationOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      teamRoster: JSON.stringify(defaultRoster, null, 2),
      rosterRequirements: JSON.stringify(defaultRequirements, null, 2),
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const parsedRoster = JSON.parse(values.teamRoster);
      const parsedRequirements = JSON.parse(values.rosterRequirements);
      const output = await weeklyLineupOptimization({ teamRoster: parsedRoster, rosterRequirements: parsedRequirements });
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to optimize lineup. Please check your input format and try again.",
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
              <CardTitle>Weekly Lineup Optimizer</CardTitle>
              <CardDescription>Enter your team roster and requirements to get the optimal lineup for this week.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <FormField
                control={form.control}
                name="teamRoster"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Team Roster (JSON format)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Paste your team roster here..." {...field} rows={10} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="rosterRequirements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Roster Requirements (JSON format)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., { 'QB': 1, 'RB': 2, ... }" {...field} rows={3} />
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
                Optimize Lineup
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {loading && (
        <Card className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="ml-4 text-muted-foreground">Calculating the winning combination...</p>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
             <CardTitle className="flex items-center gap-2"><Trophy className="text-primary"/> Optimal Lineup</CardTitle>
            <CardDescription>Projected Points: <span className="text-lg font-bold text-primary">{result.projectedPoints.toFixed(2)}</span></CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Recommended Starters</h3>
              <div className="rounded-md border">
                  {result.recommendedLineup.map((player, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border-b last:border-b-0">
                      <div>
                        <p className="font-medium">{player.playerName} <span className="text-xs text-muted-foreground">({player.position})</span></p>
                        <p className="text-xs text-muted-foreground">{player.reasoning}</p>
                      </div>
                      <div className="font-semibold text-primary">{player.predictedPoints.toFixed(2)}</div>
                    </div>
                  ))}
              </div>
            </div>
             {result.alternativeLineupOptions.length > 0 && <div>
              <h3 className="font-semibold text-lg mb-2">Alternative Options</h3>
              <div className="rounded-md border">
                  {result.alternativeLineupOptions.map((player, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border-b last:border-b-0">
                      <div>
                        <p className="font-medium">{player.playerName} <span className="text-xs text-muted-foreground">({player.position})</span></p>
                        <p className="text-xs text-muted-foreground">{player.reasoning}</p>
                      </div>
                      <div className="font-semibold">{player.predictedPoints.toFixed(2)}</div>
                    </div>
                  ))}
              </div>
            </div>}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
