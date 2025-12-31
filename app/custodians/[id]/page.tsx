"use client"

import DashboardLayout from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ArrowLeft, MoreHorizontal, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

type Question = {
  id: string
  status: "active" | "criticize" | "closed"
  prize: string
  vote: "positive" | "negative"
  voteId: string
  voteTime: string
  questionText: string
  answerText: string
}

type Proposal = {
  id: string
  status: "active" | "criticism" | "closed"
  score: number
  factualAccuracy: number
  relevanceToSection: number
  clarityReadability: number
  impactOnStructure: number
  voteId: string
  voteTime: string
  domain: string
  submissionTime: string
  proposalText: string
  sourceReference: string
}

export default function CustodianDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { id } = params

  const custodian = {
    id: id,
    name: `Dr. Sarah Martinez`,
    joinedAt: "2024-01-15",
    rating: 4.8,
    proposalsCriticized: 145,
    questionsCriticized: 89,
    income: 12500.0,
    domain: "philosophy",
  }

  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null)
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null)
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false)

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

  const getVoteColor = (vote: string) => {
    return vote === "positive" ? "text-green-500" : "text-red-500"
  }

  const handleRemoveCustodian = () => {
    // Handle custodian removal
    console.log("Remove custodian:", id)
    router.push("/custodians")
  }

  const [questionPage, setQuestionPage] = useState(1)
  const questionsPerPage = 10
  const mockQuestions: Question[] = Array.from({ length: 35 }, (_, i) => ({
    id: `Q${1000 + i}`,
    status: ["active", "criticize", "closed"][Math.floor(Math.random() * 3)] as "active" | "criticize" | "closed",
    prize: `$${(Math.random() * 500 + 50).toFixed(2)}`,
    vote: Math.random() > 0.5 ? "positive" : "negative",
    voteId: `V${5000 + i}`,
    voteTime: `2024-0${Math.floor(Math.random() * 9) + 1}-${Math.floor(Math.random() * 28) + 1} ${Math.floor(Math.random() * 24)}:${Math.floor(
      Math.random() * 60,
    )
      .toString()
      .padStart(2, "0")}`,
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
    score: ["criticism", "closed"].includes(["active", "criticism", "closed"][Math.floor(Math.random() * 3)])
      ? Math.floor(Math.random() * 11)
      : 0,
    factualAccuracy: Math.floor(Math.random() * 11),
    relevanceToSection: Math.floor(Math.random() * 11),
    clarityReadability: Math.floor(Math.random() * 11),
    impactOnStructure: Math.floor(Math.random() * 11),
    voteId: `V${6000 + i}`,
    voteTime: `2024-0${Math.floor(Math.random() * 9) + 1}-${Math.floor(Math.random() * 28) + 1} ${Math.floor(Math.random() * 24)}:${Math.floor(
      Math.random() * 60,
    )
      .toString()
      .padStart(2, "0")}`,
    submissionTime: `2024-0${Math.floor(Math.random() * 9) + 1}-${Math.floor(Math.random() * 28) + 1} ${Math.floor(Math.random() * 24)}:${Math.floor(
      Math.random() * 60,
    )
      .toString()
      .padStart(2, "0")}`,
    domain: ["philosophy", "mathematics", "physics"][Math.floor(Math.random() * 3)],
    proposalText: `This is a detailed proposal that outlines a comprehensive approach to solving a specific problem. It includes methodology, expected outcomes, and potential impact. Proposal ${i + 1}.`,
    sourceReference: `CH${Math.floor(Math.random() * 10) + 1}-S${Math.floor(Math.random() * 10) + 1}-Ss${Math.floor(Math.random() * 10) + 1}-P${Math.floor(Math.random() * 100) + 1}`,
  }))
  const totalProposalPages = Math.ceil(mockProposals.length / proposalsPerPage)
  const paginatedProposals = mockProposals.slice((proposalPage - 1) * proposalsPerPage, proposalPage * proposalsPerPage)

  return (
    <DashboardLayout>
      <div className="mb-6">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Custodians
        </Button>
        <h1 className="text-2xl font-bold">Custodian Details</h1>
      </div>

      <Card className="p-6 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-1">{custodian.name}</h2>
            <p className="text-sm text-muted-foreground">Custodian ID: {custodian.id}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="default">Login As Custodian</Button>
            <Button variant="destructive" size="sm" onClick={() => setShowRemoveConfirm(true)}>
              <Trash2 className="h-4 w-4 mr-2" />
              Remove
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Joined At</p>
            <p className="font-medium">{custodian.joinedAt}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Proposals Criticized</p>
            <p className="font-medium">{custodian.proposalsCriticized}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Questions Criticized</p>
            <p className="font-medium">{custodian.questionsCriticized}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Rating</p>
            <p className="font-medium">{custodian.rating}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Income</p>
            <p className="font-medium text-green-500">${custodian.income.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Domain of Activity</p>
            <p className="font-medium capitalize">{custodian.domain}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Activity</h2>

        <Tabs defaultValue="questions" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="questions">Question Activity</TabsTrigger>
            <TabsTrigger value="proposals">Proposals Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="questions">
            <div className="rounded-lg border border-border">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-3 text-sm font-medium">Question ID</th>
                    <th className="text-left p-3 text-sm font-medium">Status</th>
                    <th className="text-left p-3 text-sm font-medium">Prize</th>
                    <th className="text-left p-3 text-sm font-medium">Vote</th>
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
                      <td className="p-3 text-sm font-medium text-green-500">{question.prize}</td>
                      <td className="p-3">
                        <span className={`font-medium capitalize ${getVoteColor(question.vote)}`}>{question.vote}</span>
                      </td>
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
                    <th className="text-left p-3 text-sm font-medium">Source Reference</th>
                    <th className="text-left p-3 text-sm font-medium">Score</th>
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
                      <td className="p-3 text-sm text-blue-500 font-medium">{proposal.sourceReference}</td>
                      <td className="p-3">
                        {["criticism", "closed"].includes(proposal.status) ? (
                          <span className="font-medium text-yellow-500">{proposal.score}/10</span>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </td>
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
                  <p className="text-sm text-muted-foreground mb-1">Vote ID</p>
                  <p className="font-medium">{selectedQuestion.voteId}</p>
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
                  <p className="text-sm text-muted-foreground mb-1">Prize</p>
                  <p className="font-medium text-green-500">{selectedQuestion.prize}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Vote</p>
                  <span className={`font-medium capitalize ${getVoteColor(selectedQuestion.vote)}`}>
                    {selectedQuestion.vote}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Vote Time</p>
                  <p className="font-medium">{selectedQuestion.voteTime}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Question Text</p>
                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm">{selectedQuestion.questionText}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Question Answer</p>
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
                  <p className="text-sm text-muted-foreground mb-1">Vote ID</p>
                  <p className="font-medium">{selectedProposal.voteId}</p>
                </div>
              </div>

              {["criticism", "closed"].includes(selectedProposal.status) && (
                <div className="border-t border-border pt-4">
                  <h3 className="font-semibold mb-4">Scoring Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                      <span className="font-medium">Overall Score</span>
                      <span className="text-lg font-bold text-yellow-500">{selectedProposal.score}/10</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-muted/50 border border-border">
                        <p className="text-xs text-muted-foreground mb-1">Factual Accuracy</p>
                        <p className="text-sm font-medium">{selectedProposal.factualAccuracy}/10</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50 border border-border">
                        <p className="text-xs text-muted-foreground mb-1">Relevance to Section</p>
                        <p className="text-sm font-medium">{selectedProposal.relevanceToSection}/10</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50 border border-border">
                        <p className="text-xs text-muted-foreground mb-1">Clarity & Readability</p>
                        <p className="text-sm font-medium">{selectedProposal.clarityReadability}/10</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50 border border-border">
                        <p className="text-xs text-muted-foreground mb-1">Impact on Overall Structure</p>
                        <p className="text-sm font-medium">{selectedProposal.impactOnStructure}/10</p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground italic mt-2">
                      Overall Score = Average of 4 sub-scoring factors
                    </p>
                  </div>
                </div>
              )}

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

      <Dialog open={showRemoveConfirm} onOpenChange={setShowRemoveConfirm}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Remove Custodian</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to remove this custodian? This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={() => setShowRemoveConfirm(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleRemoveCustodian}>
              Remove
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  )
}
