"use client"

import { useRouter } from "next/navigation"
import { Card, CardHeader } from "@/components/ui/card"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

const mockAnswerDetails = {
  Q100: {
    A1: {
      questionId: "Q100",
      answerId: "A1",
      questionTitle: "Advanced Quantum Computing Applications",
      questionText: "What are the most promising applications of quantum computing in pharmaceutical research?",
      answerText:
        "Quantum computing shows immense promise in molecular simulation for drug discovery, particularly in modeling protein folding and enzyme interactions with unprecedented accuracy and speed.",
      userId: "U42",
      userName: "Dr. Sarah Mitchell",
      answerTime: "2024-12-22 14:30",
      positive: 45,
      negative: 2,
      overall: 43,
    },
    A2: {
      questionId: "Q100",
      answerId: "A2",
      questionTitle: "Advanced Quantum Computing Applications",
      questionText: "What are the most promising applications of quantum computing in pharmaceutical research?",
      answerText:
        "Quantum algorithms can revolutionize optimization problems in drug interactions and protein structure prediction, reducing computational time from years to hours.",
      userId: "U28",
      userName: "Prof. Emily Rodriguez",
      answerTime: "2024-12-20 10:15",
      positive: 38,
      negative: 5,
      overall: 33,
    },
  },
  Q101: {
    A1: {
      questionId: "Q101",
      answerId: "A1",
      questionTitle: "Philosophy of Artificial Intelligence",
      questionText: "Can AI ever truly understand concepts or just simulate understanding?",
      answerText:
        "Understanding remains a philosophical puzzle. AI processes information effectively but lacks consciousness and genuine semantic comprehension—it operates through statistical patterns rather than conceptual awareness.",
      userId: "U15",
      userName: "Prof. James Chen",
      answerTime: "2024-12-18 09:00",
      positive: 40,
      negative: 3,
      overall: 37,
    },
  },
}

export default function HistoryAnswerDetailPage({ params }) {
  const router = useRouter()
  const questionAnswers = mockAnswerDetails[params.id]
  const answer = questionAnswers?.[params.answerId]

  if (!answer) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Answer not found</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <Link href={`/questions/history/${params.id}`}>
            <button className="flex items-center gap-2 hover:text-foreground text-muted-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Question
            </button>
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground font-medium">{answer.questionId}</span>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground font-medium">{answer.answerId}</span>
        </div>

        {/* Answer Details Overview */}
        <Card>
          <CardHeader className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Answer ID</p>
                  <p className="font-semibold">{answer.answerId}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Question ID</p>
                  <p className="font-semibold">{answer.questionId}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">User ID</p>
                  <p className="font-semibold">{answer.userId}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">User Name</p>
                  <p className="font-semibold">{answer.userName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Answer Time</p>
                  <p className="font-semibold">{answer.answerTime}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Positive</p>
                  <p className="font-semibold text-green-400">{answer.positive}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Negative</p>
                  <p className="font-semibold text-red-400">{answer.negative}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Overall</p>
                  <p className="font-semibold">{answer.overall}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Question Title</p>
                <p className="font-semibold text-sm">{answer.questionTitle}</p>
              </div>

              <div className="pt-4">
                <p className="text-xs text-muted-foreground mb-2">Question Text</p>
                <p className="text-sm text-foreground">{answer.questionText}</p>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Answer Text</p>
                <p className="text-sm bg-muted/50 p-3 rounded">{answer.answerText}</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Answer Criticism Table */}
        <Card>
          <CardHeader className="space-y-4">
            <h3 className="font-semibold">Answer Criticism</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-3 font-semibold">Criticism ID</th>
                    <th className="text-left px-4 py-3 font-semibold">Custodian ID</th>
                    <th className="text-left px-4 py-3 font-semibold">Vote</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { criticismId: "C1", custodianId: "CD42", vote: "positive" },
                    { criticismId: "C2", custodianId: "CD28", vote: "negative" },
                    { criticismId: "C3", custodianId: "CD15", vote: "positive" },
                    { criticismId: "C4", custodianId: "CD31", vote: "positive" },
                    { criticismId: "C5", custodianId: "CD44", vote: "negative" },
                  ].map((criticism) => (
                    <tr
                      key={criticism.criticismId}
                      className="border-b border-border hover:bg-muted/50 transition-colors"
                    >
                      <td className="px-4 py-3">{criticism.criticismId}</td>
                      <td className="px-4 py-3">{criticism.custodianId}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                            criticism.vote === "positive"
                              ? "bg-green-900/30 text-green-400"
                              : "bg-red-900/30 text-red-400"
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
          </CardHeader>
        </Card>
      </div>
    </DashboardLayout>
  )
}
