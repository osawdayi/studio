"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { predictPlayerPerformance, type PredictPlayerPerformanceOutput } from "@/ai/flows/player-performance-prediction";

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
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";

const formSchema = z.object({
  playerId: z.string().min(1, "Player ID is required."),
  week: z.coerce.number().min(1, "Week must be at least 1.").max(18, "Week must be at most 18."),
  season: z.coerce.number().min(2000, "Season must be 2000 or later.").max(new Date().getFullYear() + 1),
});

export function PlayerPerformanceClient() {
  const [result, setResult] = useState<PredictPlayerPerformanceOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      playerId: "Tyreek Hill",
      week: 5,
      season: new Date().getFullYear(),
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const output = await predictPlayerPerformance(values);
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get prediction. Please try again.",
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
              <CardTitle>Player Performance Predictor</CardTitle>
              <CardDescription>Enter player details to predict their weekly fantasy performance.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              <FormField
                control={form.control}
                name="playerId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Player Name/ID</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Christian McCaffrey" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="week"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Week</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="season"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Season</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 2024" {...field} />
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
                Predict Performance
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {loading && (
        <Card className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <p className="ml-4 text-muted-foreground">Analyzing player data...</p>
        </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Prediction Results</CardTitle>
            <CardDescription>AI-powered performance projection.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border bg-card text-card-foreground p-4">
              <h3 className="text-sm font-medium text-muted-foreground">Predicted Points</h3>
              <p className="text-4xl font-bold text-primary">{result.predictedPoints.toFixed(2)}</p>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground p-4">
              <h3 className="text-sm font-medium text-muted-foreground">Confidence Interval</h3>
              <p className="text-4xl font-bold">{result.confidenceIntervalLow.toFixed(2)} - {result.confidenceIntervalHigh.toFixed(2)}</p>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground p-4">
              <h3 className="text-sm font-medium text-muted-foreground">Injury Risk</h3>
              <p className="text-4xl font-bold">{result.injuryRisk}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
