import { Header } from "@/components/header";
import { PlayerPerformanceClient } from "./client";

export default function PlayerPerformancePage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Player Performance" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <PlayerPerformanceClient />
      </main>
    </div>
  );
}
