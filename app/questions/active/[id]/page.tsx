"use client"

import React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Eye, Clock } from "lucide-react"
import Link from "next/link"

// Mock data for active questions
const mockQuestions = {
  Q1: {
    id: "Q1",
    status: "active",
    text: "What is the philosophical foundation of epistemology?",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    answeringTimeMs: 5 * 24 * 60 * 60 * 1000,
    totalAnswers: 8,
    prize: 250,
  },
  Q2: {
    id: "Q2",
    status: "active",
    text: "Explain the quantum mechanics interpretation problem.",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    answeringTimeMs: 5 * 24 * 60 * 60 * 1000,
    totalAnswers: 12,
    prize: 400,
  },
  Q3: {
    id: "Q3",
    status: "active",
    text: "What are the implications of Gödel's incompleteness theorems?",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    answeringTimeMs: 5 * 24 * 60 * 60 * 1000,
    totalAnswers: 15,
    prize: 500,
  },
  Q4: {
    id: "Q4",
    status: "active",
    text: "Discuss the role of mathematics in physics.",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    answeringTimeMs: 5 * 24 * 60 * 60 * 1000,
    totalAnswers: 5,
    prize: 300,
  },
}

const mockAnswers = [
  {
    id: "A1",
    userId: "U101",
    text: "Epistemology deals with the nature and limits of human knowledge...",
    positive: 12,
    negative: 2,
  },
  {
    id: "A2",
    userId: "U102",
    text: "The Copenhagen interpretation is one of several approaches...",
    positive: 8,
    negative: 5,
  },
  {
    id: "A3",
    userId: "U103",
    text: "These theorems demonstrate that no formal system can be...",
    positive: 15,
    negative: 1,
  },
  {
    id: "A4",
    userId: "U104",
    text: "Mathematics provides the language for describing physical laws...",
    positive: 6,
    negative: 8,
  },
  { id: "A5", userId: "U105", text: "An alternative viewpoint suggests that...", positive: 20, negative: 3 },
  { id: "A6", userId: "U106", text: "The axioms of the system are crucial here...", positive: 9, negative: 4 },
  { id: "A7", userId: "U107", text: "This raises important questions about...", positive: 11, negative: 6 },
  {
    id: "A8",
    userId: "U108",
    text: "Furthermore, we must consider the practical implications...",
    positive: 14,
    negative: 2,
  },
]

interface QuestionDetailPageProps {
  params: { id: string }
}

export default function ActiveQuestionPage({ params }: QuestionDetailPageProps) {
  const question = mockQuestions[params.id as keyof typeof mockQuestions]
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [timeLeft, setTimeLeft] = useState(question?.answeringTimeMs || 0)

  React.useEffect(() => {
    if (!question) return
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev <= 0 ? 0 : prev - 1000))
    }, 1000)
    return () => clearInterval(interval)
  }, [question])

  const formatTime = (ms) => {
    const days = Math.floor(ms / (24 * 60 * 60 * 1000))
    const hours = Math.floor((ms % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
    const minutes = Math.floor((ms % (60 * 60 * 1000)) / (60 * 1000))
    if (days > 0) return `${days}d ${hours}h ${minutes}m`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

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
                <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium bg-blue-900/30 text-blue-400">
                  Active
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-2">Question Text</p>
                <p className="text-sm">{question.text}</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Created At</p>
                  <p className="text-sm font-medium">{question.createdAt.toLocaleDateString()}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Answering Time</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-900/20 text-amber-400 text-sm font-medium">
                    <Clock className="w-4 h-4" />
                    {formatTime(timeLeft)}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Answers</p>
                  <p className="text-sm font-medium">{question.totalAnswers}</p>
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
                        <button
                          onClick={() => setSelectedAnswer(answer)}
                          className="p-2 hover:bg-muted rounded transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {selectedAnswer && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setSelectedAnswer(null)}
          >
            <Card className="w-full max-w-2xl mx-4" onClick={(e) => e.stopPropagation()}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Answer Details</CardTitle>
                <button onClick={() => setSelectedAnswer(null)} className="text-muted-foreground hover:text-foreground">
                  ✕
                </button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Answer ID</p>
                    <p className="text-sm font-medium">{selectedAnswer.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">User ID</p>
                    <p className="text-sm font-medium">{selectedAnswer.userId}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Positive</p>
                    <p className="text-sm font-medium text-green-400">{selectedAnswer.positive}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Negative</p>
                    <p className="text-sm font-medium text-red-400">{selectedAnswer.negative}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Answer Text</p>
                  <p className="text-sm bg-muted p-3 rounded">{selectedAnswer.text}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
