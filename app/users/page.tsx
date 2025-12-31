"use client"

import DashboardLayout from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  questionsAnswered: number
  proposalsSubmitted: number
  createdAt: string
}

const mockUsers: User[] = Array.from({ length: 25 }, (_, i) => ({
  id: `U${String(i + 1).padStart(3, "0")}`,
  questionsAnswered: Math.floor(Math.random() * 100) + 1,
  proposalsSubmitted: Math.floor(Math.random() * 30) + 1,
  createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
}))

export default function UsersPage() {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const totalPages = Math.ceil(mockUsers.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentUsers = mockUsers.slice(startIndex, endIndex)

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Users</h1>
          <p className="text-sm text-muted-foreground mt-1">Total Users: {mockUsers.length}</p>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr className="text-left">
                <th className="px-6 py-4 text-sm font-medium text-muted-foreground">User ID</th>
                <th className="px-6 py-4 text-sm font-medium text-muted-foreground">Questions Answered</th>
                <th className="px-6 py-4 text-sm font-medium text-muted-foreground">Proposals Submitted</th>
                <th className="px-6 py-4 text-sm font-medium text-muted-foreground">Created At</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((user) => (
                <tr key={user.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">
                    <button
                      onClick={() => router.push(`/users/${user.id}`)}
                      className="text-primary hover:underline hover:text-primary/80 transition-colors"
                    >
                      {user.id}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm">{user.questionsAnswered}</td>
                  <td className="px-6 py-4 text-sm">{user.proposalsSubmitted}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, mockUsers.length)} of {mockUsers.length} users
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className="w-9"
                >
                  {page}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
