import { Header } from "@/components/header";
import { TeamAnalysisClient } from "./client";

export default function TeamAnalysisPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Team Analysis" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <TeamAnalysisClient />
      </main>
    </div>
  );
}
