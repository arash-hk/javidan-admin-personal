"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

// Mock data for under criticism questions
const mockQuestions = {
  Q13: {
    id: "Q13",
    status: "under-criticism",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    answeringTimeMs: 7 * 24 * 60 * 60 * 1000,
    criticismTimeMs: 3 * 24 * 60 * 60 * 1000,
    totalAnswers: 6,
    totalCriticism: 3,
    prize: 200,
  },
  Q14: {
    id: "Q14",
    status: "under-criticism",
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
    answeringTimeMs: 7 * 24 * 60 * 60 * 1000,
    criticismTimeMs: 3 * 24 * 60 * 60 * 1000,
    totalAnswers: 9,
    totalCriticism: 5,
    prize: 300,
  },
  Q15: {
    id: "Q15",
    status: "under-criticism",
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    answeringTimeMs: 7 * 24 * 60 * 60 * 1000,
    criticismTimeMs: 3 * 24 * 60 * 60 * 1000,
    totalAnswers: 4,
    totalCriticism: 2,
    prize: 125,
  },
  Q16: {
    id: "Q16",
    status: "under-criticism",
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    answeringTimeMs: 7 * 24 * 60 * 60 * 1000,
    criticismTimeMs: 3 * 24 * 60 * 60 * 1000,
    totalAnswers: 11,
    totalCriticism: 7,
    prize: 400,
  },
  Q17: {
    id: "Q17",
    status: "under-criticism",
    createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000),
    answeringTimeMs: 7 * 24 * 60 * 60 * 1000,
    criticismTimeMs: 3 * 24 * 60 * 60 * 1000,
    totalAnswers: 7,
    totalCriticism: 4,
    prize: 175,
  },
}

const mockAnswers = [
  { id: "A1", userId: "U101", positive: 12, negative: 2 },
  { id: "A2", userId: "U102", positive: 8, negative: 5 },
  { id: "A3", userId: "U103", positive: 15, negative: 1 },
  { id: "A4", userId: "U104", positive: 6, negative: 8 },
  { id: "A5", userId: "U105", positive: 20, negative: 3 },
  { id: "A6", userId: "U106", positive: 9, negative: 4 },
  { id: "A7", userId: "U107", positive: 11, negative: 6 },
  { id: "A8", userId: "U108", positive: 14, negative: 2 },
]

const getStatusBadgeStyle = (status) => {
  switch (status) {
    case "active":
      return "bg-blue-900/30 text-blue-400"
    case "under-criticism":
      return "bg-amber-900/30 text-amber-400"
    case "closed":
      return "bg-gray-900/30 text-gray-400"
    default:
      return "bg-gray-900/30 text-gray-400"
  }
}

const getStatusLabel = (status) => {
  switch (status) {
    case "active":
      return "Active"
    case "under-criticism":
      return "Under Criticism"
    case "closed":
      return "Closed"
    default:
      return "Unknown"
  }
}

const TimeDisplay = ({ label, timeMs, showCountdown, status, type }) => {
  const [timeLeft, setTimeLeft] = useState(timeMs)

  useEffect(() => {
    if (!showCountdown) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) return 0
        return prev - 1000
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [showCountdown])

  const formatTime = (ms) => {
    const days = Math.floor(ms / (24 * 60 * 60 * 1000))
    const hours = Math.floor((ms % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
    const minutes = Math.floor((ms % (60 * 60 * 1000)) / (60 * 1000))

    if (days > 0) return `${days}d ${hours}h ${minutes}m`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  return (
    <div>
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      {showCountdown ? (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-900/20 text-amber-400 text-sm font-medium">
          <Clock className="w-4 h-4" />
          {formatTime(timeLeft)}
        </div>
      ) : (
        <p className="text-sm font-medium">
          {type === "answering" ? "Finished in" : "Finished at"} →{" "}
          <span className="text-muted-foreground">{new Date(Date.now() - timeMs).toLocaleDateString()}</span>
        </p>
      )}
    </div>
  )
}

interface QuestionDetailPageProps {
  params: { id: string }
}

export default function QuestionDetailPage({ params }: QuestionDetailPageProps) {
  const question = mockQuestions[params.id as keyof typeof mockQuestions]

  if (!question) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <Link href="/questions">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Questions
            </Button>
          </Link>
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">Question not found</p>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Link href="/questions">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Questions
          </Button>
        </Link>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-2">Question ID</p>
                <CardTitle>{question.id}</CardTitle>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-2">Status</p>
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium ${getStatusBadgeStyle(
                    question.status,
                  )}`}
                >
                  {getStatusLabel(question.status)}
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-2">Question Text</p>
                <p className="text-sm">
                  What are the implications of Gödel's incompleteness theorems and how do they challenge our
                  understanding of mathematical truth?
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Created At</p>
                  <p className="text-sm font-medium">{question.createdAt.toLocaleDateString()}</p>
                </div>

                <TimeDisplay
                  label="Answering Time"
                  timeMs={question.answeringTimeMs}
                  showCountdown={false}
                  status={question.status}
                  type="answering"
                />

                <TimeDisplay
                  label="Criticism Time"
                  timeMs={question.criticismTimeMs}
                  showCountdown={question.status === "under-criticism"}
                  status={question.status}
                  type="criticism"
                />

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Answers</p>
                  <p className="text-sm font-medium">{question.totalAnswers}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Criticism</p>
                  <p className="text-sm font-medium">{question.totalCriticism}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Prize</p>
                  <p className="text-sm font-medium">${question.prize}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Answers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Answer ID</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">User ID</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Positive</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Negative</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Overall</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {mockAnswers.map((answer) => (
                    <tr key={answer.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3">{answer.id}</td>
                      <td className="px-4 py-3">{answer.userId}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-1 rounded bg-green-900/20 text-green-400 text-xs font-medium">
                          {answer.positive}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-1 rounded bg-red-900/20 text-red-400 text-xs font-medium">
                          {answer.negative}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-medium">{answer.positive - answer.negative}</td>
                      <td className="px-4 py-3">
                        <Link href={`/questions/underCriticism/${question.id}/answers/${answer.id}`}>
                          <button className="p-2 hover:bg-muted rounded transition-colors">
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </Link>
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
