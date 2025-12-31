"use client"

import { useState } from "react"
import { ArrowRight, Eye } from "lucide-react"

interface Round {
  id: number
  startDate: Date
  endDate: Date
  status: "previous" | "current" | "upcoming"
}

interface Proposal {
  id: string
  userId: string
  submissionTime: Date
  submissionRound: number
  criticismRound: number
  totalCriticism?: number
  criticismScore?: number
  publicVote?: number
  condition?: "approved" | "rejected" | "pending"
  custodianCriticism?: number
  userName: string
  proposalText: string
  sourceReference: string
}

interface ProposalsTabsSectionProps {
  round: Round
}

export default function ProposalsTabsSection({ round }: ProposalsTabsSectionProps) {
  const [activeTab, setActiveTab] = useState<"new" | "criticism">("new")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedNewProposal, setSelectedNewProposal] = useState<Proposal | null>(null)
  const itemsPerPage = 10

  const newProposals: Proposal[] = Array.from({ length: 25 }, (_, i) => ({
    id: `PROP-${1000 + i}`,
    userId: `USER-${500 + i}`,
    submissionTime: new Date(round.startDate.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000),
    submissionRound: round.id,
    criticismRound: round.id + 1,
    userName: `User Name ${500 + i}`,
    proposalText: `This is a detailed proposal text for proposal ${1000 + i}. It contains the full content and details of the proposal submitted by the user.`,
    sourceReference: `CH${Math.floor(Math.random() * 5) + 1}-S${Math.floor(Math.random() * 10) + 1}-Ss${Math.floor(Math.random() * 8) + 1}-P${Math.floor(Math.random() * 20) + 1}`,
  }))

  const underCriticismProposals: Proposal[] = Array.from({ length: 28 }, (_, i) => ({
    id: `PROP-${2000 + i}`,
    userId: `USER-${600 + i}`,
    submissionTime: new Date(round.startDate.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000),
    submissionRound: round.id - 1,
    criticismRound: round.id,
    custodianCriticism: Math.floor(Math.random() * 10) + 3,
    criticismScore: (Math.random() * 10).toFixed(1),
    publicVote: Math.floor(Math.random() * 100),
    condition: round.status === "current" ? "pending" : Math.random() > 0.5 ? "approved" : "rejected",
    userName: `User Name ${600 + i}`,
    proposalText: `This is a detailed proposal text for proposal ${2000 + i}. It contains the full content and details of the proposal submitted by the user.`,
    sourceReference: `CH${Math.floor(Math.random() * 5) + 1}-S${Math.floor(Math.random() * 10) + 1}-Ss${Math.floor(Math.random() * 8) + 1}-P${Math.floor(Math.random() * 20) + 1}`,
  }))

  const displayData = activeTab === "new" ? newProposals : underCriticismProposals
  const totalPages = Math.ceil(displayData.length / itemsPerPage)
  const paginatedData = displayData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex gap-4 border-b border-border">
        <button
          onClick={() => {
            setActiveTab("new")
            setCurrentPage(1)
          }}
          className={`pb-3 text-sm font-medium transition-colors relative ${
            activeTab === "new" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          New Proposals
          {activeTab === "new" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
        </button>
        <button
          onClick={() => {
            setActiveTab("criticism")
            setCurrentPage(1)
          }}
          className={`pb-3 text-sm font-medium transition-colors relative ${
            activeTab === "criticism" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Under Criticism
          {activeTab === "criticism" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
        </button>
      </div>

      {/* Table Container */}
      <div
        className={`rounded-lg border border-border overflow-hidden ${
          activeTab === "criticism" && round.status === "current" ? "bg-muted/30" : ""
        }`}
      >
        {/* Warning Note for Active Round Criticism */}
        {activeTab === "criticism" && round.status === "current" && (
          <div className="p-3 border-b border-border bg-yellow-500/10 text-xs text-yellow-700 dark:text-yellow-400">
            Note: Criticism scores are not finalized yet and can be changed until the end of this round.
          </div>
        )}

        {/* Table */}
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Proposal ID</th>
              <th className="px-4 py-3 text-left font-medium">Submission Round</th>
              <th className="px-4 py-3 text-left font-medium">Criticism Round</th>
              {activeTab === "criticism" && (
                <>
                  <th className="px-4 py-3 text-left font-medium">Custodian Criticism</th>
                  <th className="px-4 py-3 text-left font-medium">Overall Score</th>
                  <th className="px-4 py-3 text-left font-medium">Public Vote</th>
                  <th className="px-4 py-3 text-left font-medium">Condition</th>
                </>
              )}
              <th className="px-4 py-3 text-left font-medium">Details</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((proposal) => (
              <tr key={proposal.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="px-4 py-3">{proposal.id}</td>
                <td className="px-4 py-3">Round {proposal.submissionRound}</td>
                <td className="px-4 py-3">Round {proposal.criticismRound}</td>
                {activeTab === "criticism" && (
                  <>
                    <td className="px-4 py-3">{proposal.custodianCriticism || "-"}</td>
                    <td className="px-4 py-3">
                      {proposal.criticismScore ? (
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-500 rounded-full"
                              style={{ width: `${(Number.parseFloat(proposal.criticismScore) / 10) * 100}%` }}
                            />
                          </div>
                          <span>{proposal.criticismScore}/10</span>
                        </div>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="px-4 py-3">{proposal.publicVote || "0"}</td>
                    <td className="px-4 py-3">
                      {proposal.condition === "pending" ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 text-xs bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 rounded">
                          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse" />
                          Pending
                        </span>
                      ) : proposal.condition === "approved" ? (
                        <span className="inline-flex px-2 py-1 text-xs bg-green-500/20 text-green-700 dark:text-green-400 rounded">
                          Approved
                        </span>
                      ) : (
                        <span className="inline-flex px-2 py-1 text-xs bg-red-500/20 text-red-700 dark:text-red-400 rounded">
                          Rejected
                        </span>
                      )}
                    </td>
                  </>
                )}
                <td className="px-4 py-3">
                  {activeTab === "new" ? (
                    <button
                      onClick={() => setSelectedNewProposal(proposal)}
                      className="inline-flex p-1.5 hover:bg-muted rounded transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  ) : (
                    <a
                      href={`/proposals/${proposal.id}`}
                      className="inline-flex p-1.5 hover:bg-muted rounded transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, displayData.length)}{" "}
          of {displayData.length} proposals
        </p>
        <div className="flex gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-2 py-1 text-xs rounded border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-8 h-8 text-xs rounded border transition-colors ${
                  pageNum === currentPage ? "bg-blue-500 text-white border-blue-500" : "border-border hover:bg-muted"
                }`}
              >
                {pageNum}
              </button>
            )
          })}
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-2 py-1 text-xs rounded border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal for New Proposals Details */}
      {selectedNewProposal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-lg border border-border max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-background">
              <h2 className="text-lg font-semibold">Proposal Details</h2>
              <button
                onClick={() => setSelectedNewProposal(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Proposal ID</p>
                  <p className="font-medium">{selectedNewProposal.id}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">User Name</p>
                  <p className="font-medium">{selectedNewProposal.userName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">User ID</p>
                  <p className="font-medium">{selectedNewProposal.userId}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Submission Time</p>
                  <p className="font-medium">{selectedNewProposal.submissionTime.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Submission Round</p>
                  <p className="font-medium">Round {selectedNewProposal.submissionRound}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Criticism Round</p>
                  <p className="font-medium">Round {selectedNewProposal.criticismRound}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-muted-foreground mb-1">Related Source</p>
                  <p className="font-medium text-blue-500">{selectedNewProposal.sourceReference}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-2">Proposal Text</p>
                <p className="text-sm leading-relaxed bg-muted/50 p-3 rounded">{selectedNewProposal.proposalText}</p>
              </div>
            </div>

            <div className="p-6 border-t border-border flex gap-3 justify-end">
              <button
                onClick={() => setSelectedNewProposal(null)}
                className="px-4 py-2 text-sm rounded border border-border hover:bg-muted transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
