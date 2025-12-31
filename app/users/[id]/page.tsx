"use client"

import DashboardLayout from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ArrowLeft, MoreHorizontal } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

type Question = {
  id: string
  status: "active" | "criticize" | "closed"
  answerId: string
  prize: string
  answerTime: string
  rank: number
  questionText: string
  answerText: string
}

type Proposal = {
  id: string
  status: "active" | "criticism" | "closed"
  submissionTime: string
  domain: string
  proposalText: string
  vote?: "approved" | "rejected"
  sourceReference: string
}

type Criticism = {
  id: string
  status: "active" | "criticism" | "closed"
  submissionTime: string
  domain: string
  proposalText: string
  vote?: "like" | "dislike"
  voteId?: string
  voteTime?: string
  sourceReference: string
}

export default function UserDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { id } = params

  const user = {
    id: id,
    name: "John Doe",
    joinedAt: "2024-01-15",
    role: "Contributor",
    proposalsApproved: 23,
    proposalsRejected: 5,
    questionActivity: 47,
    income: 3450.5,
  }

  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null)
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null)
  const [selectedCriticism, setSelectedCriticism] = useState<Criticism | null>(null)

  const [questionPage, setQuestionPage] = useState(1)
  const questionsPerPage = 10
  const mockQuestions: Question[] = Array.from({ length: 35 }, (_, i) => ({
    id: `Q${1000 + i}`,
    status: ["active", "criticize", "closed"][Math.floor(Math.random() * 3)] as "active" | "criticize" | "closed",
    answerId: `A${2000 + i}`,
    prize: `$${(Math.random() * 500 + 50).toFixed(2)}`,
    answerTime: `2024-0${Math.floor(Math.random() * 9) + 1}-${Math.floor(Math.random() * 28) + 1}`,
    rank: Math.floor(Math.random() * 10) + 1,
    questionText: `This is a detailed question about advanced concepts in the field. What are the implications of this approach and how does it compare to alternative methodologies? Question ${i + 1}`,
    answerText: `This is a comprehensive answer that addresses the question thoroughly. It includes detailed explanations, examples, and references to support the argument. Answer to question ${i + 1}.`,
  }))
  const totalQuestionPages = Math.ceil(mockQuestions.length / questionsPerPage)
  const paginatedQuestions = mockQuestions.slice((questionPage - 1) * questionsPerPage, questionPage * questionsPerPage)

  const [proposalPage, setProposalPage] = useState(1)
  const proposalsPerPage = 10
  const mockProposals: Proposal[] = Array.from({ length: 28 }, (_, i) => ({
    id: `P${3000 + i}`,
    status: ["active", "criticism", "closed"][Math.floor(Math.random() * 3)] as "active" | "criticism" | "closed",
    submissionTime: `2024-0${Math.floor(Math.random() * 9) + 1}-${Math.floor(Math.random() * 28) + 1} ${Math.floor(
      Math.random() * 24,
    )}:${Math.floor(Math.random() * 60)
      .toString()
      .padStart(2, "0")}`,
    domain: ["philosophy", "mathematics", "physics"][Math.floor(Math.random() * 3)],
    proposalText: `This is a detailed proposal that outlines a comprehensive approach to solving a specific problem. It includes methodology, expected outcomes, and potential impact. Proposal ${i + 1}.`,
    vote:
      ["active", "criticism", "closed"][Math.floor(Math.random() * 3)] === "closed"
        ? Math.random() > 0.5
          ? "approved"
          : "rejected"
        : undefined,
    sourceReference: `CH${Math.floor(Math.random() * 10) + 1}-S${Math.floor(Math.random() * 10) + 1}-Ss${Math.floor(Math.random() * 10) + 1}-P${Math.floor(Math.random() * 100) + 1}`,
  }))
  const totalProposalPages = Math.ceil(mockProposals.length / proposalsPerPage)
  const paginatedProposals = mockProposals.slice((proposalPage - 1) * proposalsPerPage, proposalPage * proposalsPerPage)

  const [criticismPage, setCriticismPage] = useState(1)
  const criticismsPerPage = 10
  const mockCriticisms: Criticism[] = Array.from({ length: 24 }, (_, i) => {
    const status = ["active", "criticism", "closed"][Math.floor(Math.random() * 3)] as "active" | "criticism" | "closed"
    return {
      id: `P${5000 + i}`,
      status,
      submissionTime: `2024-0${Math.floor(Math.random() * 9) + 1}-${Math.floor(Math.random() * 28) + 1} ${Math.floor(
        Math.random() * 24,
      )}:${Math.floor(Math.random() * 60)
        .toString()
        .padStart(2, "0")}`,
      domain: ["philosophy", "mathematics", "physics"][Math.floor(Math.random() * 3)],
      proposalText: `This is a detailed proposal that has been criticized. It includes comprehensive analysis and feedback. Criticism ${i + 1}.`,
      vote: status === "criticism" || status === "closed" ? (Math.random() > 0.5 ? "like" : "dislike") : undefined,
      voteId: status === "criticism" || status === "closed" ? `V${6000 + i}` : undefined,
      voteTime:
        status === "criticism" || status === "closed"
          ? `2024-0${Math.floor(Math.random() * 9) + 1}-${Math.floor(Math.random() * 28) + 1} ${Math.floor(
              Math.random() * 24,
            )}:${Math.floor(Math.random() * 60)
              .toString()
              .padStart(2, "0")}`
          : undefined,
      sourceReference: `CH${Math.floor(Math.random() * 10) + 1}-S${Math.floor(Math.random() * 10) + 1}-Ss${Math.floor(Math.random() * 10) + 1}-P${Math.floor(Math.random() * 100) + 1}`,
    }
  })
  const totalCriticismPages = Math.ceil(mockCriticisms.length / criticismsPerPage)
  const paginatedCriticisms = mockCriticisms.slice(
    (criticismPage - 1) * criticismsPerPage,
    criticismPage * criticismsPerPage,
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "criticize":
      case "criticism":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "closed":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  return (
    <DashboardLayout>
      <div className="mb-6">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Users
        </Button>
        <h1 className="text-2xl font-bold">User Details</h1>
      </div>

      <Card className="p-6 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-1">{user.name}</h2>
            <p className="text-sm text-muted-foreground">User ID: {user.id}</p>
          </div>
          <Button variant="default">Login As User</Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Joined At</p>
            <p className="font-medium">{user.joinedAt}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Role</p>
            <p className="font-medium">{user.role}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Proposals Approved</p>
            <p className="font-medium text-green-500">{user.proposalsApproved}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Proposals Rejected</p>
            <p className="font-medium text-red-500">{user.proposalsRejected}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Question Activity</p>
            <p className="font-medium">{user.questionActivity}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Income</p>
            <p className="font-medium text-green-500">${user.income.toFixed(2)}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Activity</h2>

        <Tabs defaultValue="questions" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="questions">Question Activity</TabsTrigger>
            <TabsTrigger value="proposals">Proposals Activity</TabsTrigger>
            <TabsTrigger value="criticism">Criticism Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="questions">
            <div className="rounded-lg border border-border">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-3 text-sm font-medium">Question ID</th>
                    <th className="text-left p-3 text-sm font-medium">Status</th>
                    <th className="text-left p-3 text-sm font-medium">Answer ID</th>
                    <th className="text-left p-3 text-sm font-medium">Prize</th>
                    <th className="text-left p-3 text-sm font-medium">Answer Time</th>
                    <th className="text-left p-3 text-sm font-medium">Rank</th>
                    <th className="text-left p-3 text-sm font-medium">More Details</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedQuestions.map((question, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted/30">
                      <td className="p-3 text-sm">{question.id}</td>
                      <td className="p-3">
                        <span
                          className={`inline-block px-2 py-1 rounded-md text-xs border ${getStatusColor(question.status)}`}
                        >
                          {question.status}
                        </span>
                      </td>
                      <td className="p-3 text-sm">{question.answerId}</td>
                      <td className="p-3 text-sm font-medium text-green-500">{question.prize}</td>
                      <td className="p-3 text-sm text-muted-foreground">{question.answerTime}</td>
                      <td className="p-3 text-sm">{question.status === "closed" ? `#${question.rank}` : "-"}</td>
                      <td className="p-3">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setSelectedQuestion(question)}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-muted-foreground">
                Showing {(questionPage - 1) * questionsPerPage + 1} to{" "}
                {Math.min(questionPage * questionsPerPage, mockQuestions.length)} of {mockQuestions.length} questions
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuestionPage((p) => Math.max(1, p - 1))}
                  disabled={questionPage === 1}
                >
                  Previous
                </Button>
                {Array.from({ length: totalQuestionPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={page === questionPage ? "default" : "outline"}
                    size="sm"
                    onClick={() => setQuestionPage(page)}
                    className="w-10"
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuestionPage((p) => Math.min(totalQuestionPages, p + 1))}
                  disabled={questionPage === totalQuestionPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="proposals">
            <div className="rounded-lg border border-border">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-3 text-sm font-medium">Proposal ID</th>
                    <th className="text-left p-3 text-sm font-medium">Status</th>
                    <th className="text-left p-3 text-sm font-medium">Submission Time</th>
                    <th className="text-left p-3 text-sm font-medium">Vote</th>
                    <th className="text-left p-3 text-sm font-medium">Source Reference</th>
                    <th className="text-left p-3 text-sm font-medium">More Details</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedProposals.map((proposal, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted/30">
                      <td className="p-3 text-sm">{proposal.id}</td>
                      <td className="p-3">
                        <span
                          className={`inline-block px-2 py-1 rounded-md text-xs border ${getStatusColor(proposal.status)}`}
                        >
                          {proposal.status}
                        </span>
                      </td>
                      <td className="p-3 text-sm text-muted-foreground">{proposal.submissionTime}</td>
                      <td className="p-3 text-sm">
                        {proposal.status === "closed" && proposal.vote ? (
                          <span
                            className={`inline-block px-2 py-1 rounded-md text-xs border ${
                              proposal.vote === "approved"
                                ? "bg-green-500/10 text-green-500 border-green-500/20"
                                : "bg-red-500/10 text-red-500 border-red-500/20"
                            }`}
                          >
                            {proposal.vote}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="p-3 text-sm">{proposal.sourceReference}</td>
                      <td className="p-3">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setSelectedProposal(proposal)}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-muted-foreground">
                Showing {(proposalPage - 1) * proposalsPerPage + 1} to{" "}
                {Math.min(proposalPage * proposalsPerPage, mockProposals.length)} of {mockProposals.length} proposals
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setProposalPage((p) => Math.max(1, p - 1))}
                  disabled={proposalPage === 1}
                >
                  Previous
                </Button>
                {Array.from({ length: totalProposalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={page === proposalPage ? "default" : "outline"}
                    size="sm"
                    onClick={() => setProposalPage(page)}
                    className="w-10"
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setProposalPage((p) => Math.min(totalProposalPages, p + 1))}
                  disabled={proposalPage === totalProposalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="criticism">
            <div className="rounded-lg border border-border">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-3 text-sm font-medium">Proposal ID</th>
                    <th className="text-left p-3 text-sm font-medium">Status</th>
                    <th className="text-left p-3 text-sm font-medium">Submission Time</th>
                    <th className="text-left p-3 text-sm font-medium">Vote</th>
                    <th className="text-left p-3 text-sm font-medium">Source Reference</th>
                    <th className="text-left p-3 text-sm font-medium">More Details</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCriticisms.map((criticism, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted/30">
                      <td className="p-3 text-sm">{criticism.id}</td>
                      <td className="p-3">
                        <span
                          className={`inline-block px-2 py-1 rounded-md text-xs border ${getStatusColor(criticism.status)}`}
                        >
                          {criticism.status}
                        </span>
                      </td>
                      <td className="p-3 text-sm text-muted-foreground">{criticism.submissionTime}</td>
                      <td className="p-3 text-sm">
                        {(criticism.status === "criticism" || criticism.status === "closed") && criticism.vote ? (
                          <span
                            className={`inline-block px-2 py-1 rounded-md text-xs border ${
                              criticism.vote === "like"
                                ? "bg-green-500/10 text-green-500 border-green-500/20"
                                : "bg-red-500/10 text-red-500 border-red-500/20"
                            }`}
                          >
                            {criticism.vote}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="p-3 text-sm">{criticism.sourceReference}</td>
                      <td className="p-3">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setSelectedCriticism(criticism)}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-muted-foreground">
                Showing {(criticismPage - 1) * criticismsPerPage + 1} to{" "}
                {Math.min(criticismPage * criticismsPerPage, mockCriticisms.length)} of {mockCriticisms.length}{" "}
                criticisms
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCriticismPage((p) => Math.max(1, p - 1))}
                  disabled={criticismPage === 1}
                >
                  Previous
                </Button>
                {Array.from({ length: totalCriticismPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={page === criticismPage ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCriticismPage(page)}
                    className="w-10"
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCriticismPage((p) => Math.min(totalCriticismPages, p + 1))}
                  disabled={criticismPage === totalCriticismPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      <Dialog open={selectedQuestion !== null} onOpenChange={() => setSelectedQuestion(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Question Activity Details</DialogTitle>
          </DialogHeader>
          {selectedQuestion && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Question ID</p>
                  <p className="font-medium">{selectedQuestion.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <span
                    className={`inline-block px-2 py-1 rounded-md text-xs border ${getStatusColor(selectedQuestion.status)}`}
                  >
                    {selectedQuestion.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Answer ID</p>
                  <p className="font-medium">{selectedQuestion.answerId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Prize</p>
                  <p className="font-medium text-green-500">{selectedQuestion.prize}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Answer Time</p>
                  <p className="font-medium">{selectedQuestion.answerTime}</p>
                </div>
                {selectedQuestion.status === "closed" && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Rank</p>
                    <p className="font-medium">#{selectedQuestion.rank}</p>
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Question Text</p>
                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm">{selectedQuestion.questionText}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Answer Text</p>
                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm">{selectedQuestion.answerText}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={selectedProposal !== null} onOpenChange={() => setSelectedProposal(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Proposal Activity Details</DialogTitle>
          </DialogHeader>
          {selectedProposal && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Proposal ID</p>
                  <p className="font-medium">{selectedProposal.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <span
                    className={`inline-block px-2 py-1 rounded-md text-xs border ${getStatusColor(selectedProposal.status)}`}
                  >
                    {selectedProposal.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Domain</p>
                  <p className="font-medium capitalize">{selectedProposal.domain}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Submission Time</p>
                  <p className="font-medium">{selectedProposal.submissionTime}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Source Reference</p>
                  <p className="font-medium text-blue-500">{selectedProposal.sourceReference}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Vote</p>
                  {selectedProposal.status === "closed" && selectedProposal.vote ? (
                    <span
                      className={`inline-block px-2 py-1 rounded-md text-xs border ${
                        selectedProposal.vote === "approved"
                          ? "bg-green-500/10 text-green-500 border-green-500/20"
                          : "bg-red-500/10 text-red-500 border-red-500/20"
                      }`}
                    >
                      {selectedProposal.vote}
                    </span>
                  ) : (
                    "-"
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Proposal Text</p>
                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm">{selectedProposal.proposalText}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCriticism !== null} onOpenChange={() => setSelectedCriticism(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Criticism Activity Details</DialogTitle>
          </DialogHeader>
          {selectedCriticism && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Proposal ID</p>
                  <p className="font-medium">{selectedCriticism.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <span
                    className={`inline-block px-2 py-1 rounded-md text-xs border ${getStatusColor(selectedCriticism.status)}`}
                  >
                    {selectedCriticism.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Domain</p>
                  <p className="font-medium capitalize">{selectedCriticism.domain}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Submission Time</p>
                  <p className="font-medium">{selectedCriticism.submissionTime}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Source Reference</p>
                  <p className="font-medium text-blue-500">{selectedCriticism.sourceReference}</p>
                </div>
                {(selectedCriticism.status === "criticism" || selectedCriticism.status === "closed") && (
                  <>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Vote ID</p>
                      <p className="font-medium">{selectedCriticism.voteId || "-"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Vote</p>
                      <span
                        className={`inline-block px-2 py-1 rounded-md text-xs border ${
                          selectedCriticism.vote === "like"
                            ? "bg-green-500/10 text-green-500 border-green-500/20"
                            : "bg-red-500/10 text-red-500 border-red-500/20"
                        }`}
                      >
                        {selectedCriticism.vote}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Vote Time</p>
                      <p className="font-medium">{selectedCriticism.voteTime}</p>
                    </div>
                  </>
                )}
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Proposal Text</p>
                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm">{selectedCriticism.proposalText}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  )
}
