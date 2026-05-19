// src/pages/Home.tsx

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold tracking-tight">
            AI Resume Analyzer
          </h1>

          <p className="text-zinc-400 mt-4 text-lg">
            ATS scoring, keyword matching, and AI-powered resume insights
          </p>
        </div>

        {/* Main Card */}
        <Card className="bg-zinc-900 border-zinc-800 text-white rounded-2xl">
          <CardContent className="p-8 space-y-8">

            {/* Resume Upload */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-zinc-300">
                Upload Resume
              </label>

              <Input
                type="file"
                className="bg-zinc-950 border-zinc-700 text-white file:text-white"
              />
            </div>

            {/* Job Description */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-zinc-300">
                Job Description
              </label>

              <Textarea
                placeholder="Paste the job description here..."
                className="min-h-[220px] bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-500"
              />
            </div>

            {/* Analyze Button */}
            <Button className="w-full h-12 text-base font-semibold rounded-xl">
              Analyze Resume
            </Button>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default Home;