"use client"

import { useState } from "react"
import { Card, CardHeader } from "@/components/ui/card"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

const mockClosedQuestions = [
  { id: "Q100", totalAnswers: 8, totalCriticism: 4, prize: 300, winnerId: "U42" },
  { id: "Q101", totalAnswers: 6, totalCriticism: 3, prize: 200, winnerId: "U15" },
  { id: "Q102", totalAnswers: 10, totalCriticism: 5, prize: 400, winnerId: "U33" },
  { id: "Q103", totalAnswers: 7, totalCriticism: 4, prize: 250, winnerId: "U28" },
  { id: "Q104", totalAnswers: 9, totalCriticism: 5, prize: 350, winnerId: "U51" },
  { id: "Q105", totalAnswers: 5, totalCriticism: 2, prize: 150, winnerId: "U19" },
  { id: "Q106", totalAnswers: 11, totalCriticism: 6, prize: 450, winnerId: "U44" },
  { id: "Q107", totalAnswers: 4, totalCriticism: 2, prize: 120, winnerId: "U10" },
  { id: "Q108", totalAnswers: 12, totalCriticism: 6, prize: 500, winnerId: "U67" },
  { id: "Q109", totalAnswers: 6, totalCriticism: 3, prize: 180, winnerId: "U22" },
]

const ITEMS_PER_PAGE = 5

export default function QuestionsHistoryPage() {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPrizeGiven = mockClosedQuestions.reduce((sum, q) => sum + q.prize, 0)

  const getPaginatedData = () => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return mockClosedQuestions.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }

  const totalPages = Math.ceil(mockClosedQuestions.length / ITEMS_PER_PAGE)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Questions History</h1>

        {/* Stats Section */}
        <div className="flex gap-6 text-sm">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Total Prize Given</p>
            <p className="font-semibold">${totalPrizeGiven}</p>
          </div>
          <div className="w-px bg-border" />
          <div>
            <p className="text-xs text-muted-foreground mb-1">Total Questions Closed</p>
            <p className="font-semibold">{mockClosedQuestions.length}</p>
          </div>
        </div>

        {/* Closed Questions Table */}
        <Card>
          <CardHeader className="pb-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Question ID</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Total Answers</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Total Criticism</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Prize</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Winner ID</th>
                    <th className="text-left px-4 py-3 font-medium text-xs text-muted-foreground">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {getPaginatedData().map((question) => (
                    <tr key={question.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3">{question.id}</td>
                      <td className="px-4 py-3">{question.totalAnswers}</td>
                      <td className="px-4 py-3">{question.totalCriticism}</td>
                      <td className="px-4 py-3">${question.prize}</td>
                      <td className="px-4 py-3">{question.winnerId}</td>
                      <td className="px-4 py-3">
                        <Link href={`/questions/history/${question.id}`}>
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

            {/* Pagination */}
            <div className="flex items-center justify-between pt-4 px-4">
              <p className="text-xs text-muted-foreground">
                Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to{" "}
                {Math.min(currentPage * ITEMS_PER_PAGE, mockClosedQuestions.length)} of {mockClosedQuestions.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-1 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                        currentPage === i + 1 ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-1 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </CardHeader>
        </Card>
      </div>
    </DashboardLayout>
  )
}
