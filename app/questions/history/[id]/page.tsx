"use client"

import { useRouter } from "next/navigation"
import { Card, CardHeader } from "@/components/ui/card"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

const mockQuestionDetails = {
  Q100: {
    id: "Q100",
    title: "Advanced Quantum Computing Applications",
    description: "What are the most promising applications of quantum computing in pharmaceutical research?",
    status: "closed",
    prize: 300,
    winnerId: "U42",
    winnerName: "Dr. Sarah Mitchell",
    totalAnswers: 8,
    totalCriticism: 4,
    createdAt: "2024-12-15",
    answeringClosedAt: "2024-12-22",
    closedAt: "2024-12-28",
    winnerAnswer:
      "Quantum computing shows immense promise in molecular simulation for drug discovery, particularly in modeling protein folding and enzyme interactions with unprecedented accuracy and speed.",
  },
  Q101: {
    id: "Q101",
    title: "Philosophy of Artificial Intelligence",
    description: "Can AI ever truly understand concepts or just simulate understanding?",
    status: "closed",
    prize: 200,
    winnerId: "U15",
    winnerName: "Prof. James Chen",
    totalAnswers: 6,
    totalCriticism: 3,
    createdAt: "2024-12-10",
    answeringClosedAt: "2024-12-18",
    closedAt: "2024-12-23",
    winnerAnswer:
      "Understanding remains a philosophical puzzle. AI processes information effectively but lacks consciousness and genuine semantic comprehension—it operates through statistical patterns rather than conceptual awareness.",
  },
}

const mockAnswerRankings = {
  Q100: [
    { answerId: "A1", userId: "U42", positive: 45, negative: 2, overall: 43 },
    { answerId: "A2", userId: "U28", positive: 38, negative: 5, overall: 33 },
    { answerId: "A3", userId: "U15", positive: 32, negative: 8, overall: 24 },
    { answerId: "A4", userId: "U52", positive: 25, negative: 12, overall: 13 },
    { answerId: "A5", userId: "U33", positive: 18, negative: 6, overall: 12 },
  ],
  Q101: [
    { answerId: "A1", userId: "U15", positive: 40, negative: 3, overall: 37 },
    { answerId: "A2", userId: "U22", positive: 35, negative: 7, overall: 28 },
    { answerId: "A3", userId: "U18", positive: 28, negative: 4, overall: 24 },
  ],
}

export default function HistoryQuestionDetailPage({ params }) {
  const router = useRouter()
  const question = mockQuestionDetails[params.id]
  const rankings = mockAnswerRankings[params.id] || []

  if (!question) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Question not found</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <Link href="/questions/history">
            <button className="flex items-center gap-2 hover:text-foreground text-muted-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to History
            </button>
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground font-medium">{question.id}</span>
        </div>

        {/* Question Details Overview */}
        <Card>
          <CardHeader className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Question ID</p>
                  <p className="font-semibold">{question.id}</p>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-900/30 text-green-400 text-xs font-medium">
                  Closed
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Prize</p>
                  <p className="font-semibold">${question.prize}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Answers</p>
                  <p className="font-semibold">{question.totalAnswers}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Criticism</p>
                  <p className="font-semibold">{question.totalCriticism}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Winner ID</p>
                  <p className="font-semibold">{question.winnerId}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Created At</p>
                  <p className="font-semibold">{question.createdAt}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Answering Closed At</p>
                  <p className="font-semibold">{question.answeringClosedAt}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Winner Name</p>
                  <p className="font-semibold">{question.winnerName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Closed At</p>
                  <p className="font-semibold">{question.closedAt}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Question Title</p>
                <p className="font-semibold text-sm">{question.title}</p>
              </div>

              <div className="pt-4">
                <p className="text-xs text-muted-foreground mb-2">Question Description</p>
                <p className="text-sm text-foreground">{question.description}</p>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Winning Answer</p>
                <p className="text-sm bg-muted/50 p-3 rounded">{question.winnerAnswer}</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Rankings Table Section */}
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-lg mb-4">Answer Rankings</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-3 font-semibold">Answer ID</th>
                    <th className="text-left px-4 py-3 font-semibold">User ID</th>
                    <th className="text-left px-4 py-3 font-semibold">Positive</th>
                    <th className="text-left px-4 py-3 font-semibold">Negative</th>
                    <th className="text-left px-4 py-3 font-semibold">Overall</th>
                    <th className="text-left px-4 py-3 font-semibold">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {rankings.map((ranking) => (
                    <tr key={ranking.answerId} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3">{ranking.answerId}</td>
                      <td className="px-4 py-3">{ranking.userId}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-900/30 text-green-400">
                          {ranking.positive}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-red-900/30 text-red-400">
                          {ranking.negative}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold">{ranking.overall}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => router.push(`/questions/history/${params.id}/answers/${ranking.answerId}`)}
                          className="p-1 hover:bg-muted rounded transition-colors"
                          aria-label="View answer details"
                        >
                          <ArrowLeft className="w-4 h-4 rotate-180" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardHeader>
        </Card>
      </div>
    </DashboardLayout>
  )
}
