"use client"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

// Mock data
const mockQuestions = {
  Q13: {
    id: "Q13",
    text: "What are the implications of Gödel's incompleteness theorems and how do they challenge our understanding of mathematical truth?",
    status: "under-criticism",
  },
  Q14: {
    id: "Q14",
    text: "How does quantum entanglement relate to Einstein's theory of relativity?",
    status: "under-criticism",
  },
}

const mockAnswers = {
  A1: {
    id: "A1",
    questionId: "Q13",
    userId: "U101",
    userName: "Alice Johnson",
    text: "Gödel's incompleteness theorems demonstrate that any consistent formal system is incomplete...",
    answerTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    positive: 12,
    negative: 2,
  },
  A2: {
    id: "A2",
    questionId: "Q13",
    userId: "U102",
    userName: "Bob Smith",
    text: "These theorems fundamentally challenge the notion of complete mathematical truth...",
    answerTime: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    positive: 8,
    negative: 5,
  },
}

const mockCriticisms = [
  { id: "C1", custodianId: "CU1", vote: "positive" },
  { id: "C2", custodianId: "CU2", vote: "negative" },
  { id: "C3", custodianId: "CU3", vote: "positive" },
  { id: "C4", custodianId: "CU4", vote: "positive" },
  { id: "C5", custodianId: "CU5", vote: "negative" },
  { id: "C6", custodianId: "CU6", vote: "positive" },
]

interface AnswerDetailPageProps {
  params: { id: string; answerId: string }
}

export default function AnswerDetailPage({ params }: AnswerDetailPageProps) {
  const questionId = params.id
  const answerId = params.answerId

  const question = mockQuestions[questionId as keyof typeof mockQuestions]
  const answer = mockAnswers[answerId as keyof typeof mockAnswers]

  if (!question || !answer) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <Link href={`/questions/underCriticism/${questionId}`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">Data not found</p>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    )
  }

  const overall = answer.positive - answer.negative

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <Link href="/questions" className="text-muted-foreground hover:text-foreground">
            Questions
          </Link>
          <span className="text-muted-foreground">/</span>
          <Link
            href={`/questions/underCriticism/${questionId}`}
            className="text-muted-foreground hover:text-foreground"
          >
            {questionId}
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground font-medium">{answerId}</span>
        </div>

        <Link href={`/questions/underCriticism/${questionId}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Question
          </Button>
        </Link>

        {/* Top Section - Answer Details */}
        <Card>
          <CardHeader>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Question ID</p>
                <p className="text-sm font-medium">{question.id}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Status</p>
                <span className="inline-flex items-center px-2 py-1 rounded-lg bg-amber-900/30 text-amber-400 text-xs font-medium">
                  Under Criticism
                </span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Answer ID</p>
                <p className="text-sm font-medium">{answer.id}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">User ID</p>
                <p className="text-sm font-medium">{answer.userId}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Question Text</p>
              <p className="text-sm">{question.text}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Answer Text</p>
              <p className="text-sm">{answer.text}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Username</p>
                <p className="text-sm font-medium">{answer.userName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Answer Time</p>
                <p className="text-sm font-medium">{answer.answerTime.toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Positive</p>
                <span className="inline-flex items-center px-2 py-1 rounded bg-green-900/20 text-green-400 text-xs font-medium">
                  {answer.positive}
                </span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Negative</p>
                <span className="inline-flex items-center px-2 py-1 rounded bg-red-900/20 text-red-400 text-xs font-medium">
                  {answer.negative}
                </span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Overall</p>
                <p className={`text-sm font-medium ${overall >= 0 ? "text-green-400" : "text-red-400"}`}>{overall}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bottom Section - Answer Criticism Table */}
        <Card>
          <CardHeader>
            <CardTitle>Answer Criticism</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Criticism ID</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Custodian ID</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Vote</th>
                  </tr>
                </thead>
                <tbody>
                  {mockCriticisms.map((criticism) => (
                    <tr key={criticism.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3">{criticism.id}</td>
                      <td className="px-4 py-3">{criticism.custodianId}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                            criticism.vote === "positive"
                              ? "bg-green-900/20 text-green-400"
                              : "bg-red-900/20 text-red-400"
                          }`}
                        >
                          {criticism.vote === "positive" ? "Positive" : "Negative"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
