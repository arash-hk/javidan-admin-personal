"use client"

import { useState } from "react"
import { Card, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardLayout } from "@/components/dashboard-layout"
import { History, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

const mockActiveQuestions = [
  { id: "Q1", totalAnswers: 5, prize: 100, endsIn: 2 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000 + 30 * 60 * 1000 },
  { id: "Q2", totalAnswers: 12, prize: 250, endsIn: 1 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000 },
  { id: "Q3", totalAnswers: 3, prize: 75, endsIn: 3 * 24 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000 },
  { id: "Q4", totalAnswers: 8, prize: 150, endsIn: 5 * 24 * 60 * 60 * 1000 },
  { id: "Q5", totalAnswers: 15, prize: 500, endsIn: 4 * 60 * 60 * 1000 },
  { id: "Q6", totalAnswers: 2, prize: 50, endsIn: 6 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000 },
  { id: "Q7", totalAnswers: 9, prize: 200, endsIn: 2 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000 },
  { id: "Q8", totalAnswers: 11, prize: 350, endsIn: 1 * 24 * 60 * 60 * 1000 + 10 * 60 * 60 * 1000 },
  { id: "Q9", totalAnswers: 6, prize: 120, endsIn: 3 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000 },
  { id: "Q10", totalAnswers: 14, prize: 450, endsIn: 4 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000 },
  { id: "Q11", totalAnswers: 4, prize: 90, endsIn: 2 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000 },
  { id: "Q12", totalAnswers: 7, prize: 180, endsIn: 1 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000 },
]

const mockUnderCriticismQuestions = [
  { id: "Q13", totalAnswers: 6, totalCriticism: 3, prize: 200 },
  { id: "Q14", totalAnswers: 9, totalCriticism: 5, prize: 300 },
  { id: "Q15", totalAnswers: 4, totalCriticism: 2, prize: 125 },
  { id: "Q16", totalAnswers: 11, totalCriticism: 7, prize: 400 },
  { id: "Q17", totalAnswers: 7, totalCriticism: 4, prize: 175 },
  { id: "Q18", totalAnswers: 10, totalCriticism: 6, prize: 280 },
  { id: "Q19", totalAnswers: 5, totalCriticism: 3, prize: 150 },
  { id: "Q20", totalAnswers: 13, totalCriticism: 8, prize: 380 },
  { id: "Q21", totalAnswers: 8, totalCriticism: 4, prize: 220 },
  { id: "Q22", totalAnswers: 12, totalCriticism: 6, prize: 320 },
]

const ITEMS_PER_PAGE = 5

export default function QuestionsPage() {
  const [selectedQuestion, setSelectedQuestion] = useState(null)
  const [activeCurrentPage, setActiveCurrentPage] = useState(1)
  const [criticismCurrentPage, setCriticismCurrentPage] = useState(1)

  const formatTimeRemaining = (ms) => {
    const days = Math.floor(ms / (24 * 60 * 60 * 1000))
    const hours = Math.floor((ms % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
    const minutes = Math.floor((ms % (60 * 60 * 1000)) / (60 * 1000))

    if (days > 0) return `${days}d ${hours}h`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  const getActivePaginatedData = () => {
    const startIndex = (activeCurrentPage - 1) * ITEMS_PER_PAGE
    return mockActiveQuestions.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }

  const getCriticismPaginatedData = () => {
    const startIndex = (criticismCurrentPage - 1) * ITEMS_PER_PAGE
    return mockUnderCriticismQuestions.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }

  const activeTotalPages = Math.ceil(mockActiveQuestions.length / ITEMS_PER_PAGE)
  const criticismTotalPages = Math.ceil(mockUnderCriticismQuestions.length / ITEMS_PER_PAGE)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">All Questions</h1>
          <Link href="/questions/history">
            <button className="p-2 hover:bg-muted rounded transition-colors">
              <History className="w-5 h-5 text-muted-foreground" />
            </button>
          </Link>
        </div>

        <div className="flex gap-6 text-sm">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Total Active</p>
            <p className="font-semibold">{mockActiveQuestions.length}</p>
          </div>
          <div className="w-px bg-border" />
          <div>
            <p className="text-xs text-muted-foreground mb-1">Under Criticism</p>
            <p className="font-semibold">{mockUnderCriticismQuestions.length}</p>
          </div>
        </div>

        {/* Tabs */}
        <Card>
          <CardHeader className="pb-3">
            <Tabs defaultValue="active" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="criticism">Under Criticism</TabsTrigger>
              </TabsList>

              {/* Active Tab */}
              <TabsContent value="active" className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Question ID</th>
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Total Answers</th>
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Prize</th>
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Ends In</th>
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getActivePaginatedData().map((question) => (
                        <tr key={question.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                          <td className="px-4 py-3">{question.id}</td>
                          <td className="px-4 py-3">{question.totalAnswers}</td>
                          <td className="px-4 py-3">${question.prize}</td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center gap-2 px-2 py-1 rounded bg-amber-900/20 text-amber-400 text-xs font-medium">
                              {formatTimeRemaining(question.endsIn)}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <Link href={`/questions/active/${question.id}`}>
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
                <div className="flex items-center justify-between pt-4 px-4">
                  <p className="text-xs text-muted-foreground">
                    Showing {(activeCurrentPage - 1) * ITEMS_PER_PAGE + 1} to{" "}
                    {Math.min(activeCurrentPage * ITEMS_PER_PAGE, mockActiveQuestions.length)} of{" "}
                    {mockActiveQuestions.length}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={activeCurrentPage === 1}
                      className="p-1 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="flex gap-1">
                      {Array.from({ length: activeTotalPages }).map((_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => setActiveCurrentPage(i + 1)}
                          className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                            activeCurrentPage === i + 1 ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setActiveCurrentPage((p) => Math.min(activeTotalPages, p + 1))}
                      disabled={activeCurrentPage === activeTotalPages}
                      className="p-1 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </TabsContent>

              {/* Under Criticism Tab */}
              <TabsContent value="criticism" className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Question ID</th>
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Total Answers</th>
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Prize</th>
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">
                          Total Criticism
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Ends In</th>
                        <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getCriticismPaginatedData().map((question) => (
                        <tr key={question.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                          <td className="px-4 py-3">{question.id}</td>
                          <td className="px-4 py-3">{question.totalAnswers}</td>
                          <td className="px-4 py-3">${question.prize}</td>
                          <td className="px-4 py-3">{question.totalCriticism}</td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center gap-2 px-2 py-1 rounded bg-amber-900/20 text-amber-400 text-xs font-medium">
                              3d 5h
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <Link href={`/questions/underCriticism/${question.id}`}>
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
                <div className="flex items-center justify-between pt-4 px-4">
                  <p className="text-xs text-muted-foreground">
                    Showing {(criticismCurrentPage - 1) * ITEMS_PER_PAGE + 1} to{" "}
                    {Math.min(criticismCurrentPage * ITEMS_PER_PAGE, mockUnderCriticismQuestions.length)} of{" "}
                    {mockUnderCriticismQuestions.length}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCriticismCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={criticismCurrentPage === 1}
                      className="p-1 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="flex gap-1">
                      {Array.from({ length: criticismTotalPages }).map((_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => setCriticismCurrentPage(i + 1)}
                          className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                            criticismCurrentPage === i + 1 ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setCriticismCurrentPage((p) => Math.min(criticismTotalPages, p + 1))}
                      disabled={criticismCurrentPage === criticismTotalPages}
                      className="p-1 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardHeader>
        </Card>
      </div>
    </DashboardLayout>
  )
}
