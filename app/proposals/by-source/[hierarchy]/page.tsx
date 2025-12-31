"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ChevronLeft, Eye, ArrowRight } from "lucide-react"
import { useRouter, useParams } from "next/navigation"
import { useState } from "react"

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

export default function FilteredProposalsPage() {
  const router = useRouter()
  const params = useParams()
  const hierarchy = params.hierarchy as string
  const [activeTab, setActiveTab] = useState<"active" | "criticism" | "closed">("active")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedNewProposal, setSelectedNewProposal] = useState<Proposal | null>(null)
  const itemsPerPage = 10

  // Parse the hierarchy string
  const parseHierarchy = (h: string) => {
    const parts = h.split(/(?=CH|S|Ss|P)/)
    return parts.filter((p) => p.length > 0)
  }

  const hierarchyParts = parseHierarchy(hierarchy)

  // Generate filtered proposals data
  const activeProposals: Proposal[] = Array.from({ length: 15 }, (_, i) => ({
    id: `PROP-${3000 + i}`,
    userId: `USER-${700 + i}`,
    submissionTime: new Date(),
    submissionRound: 10,
    criticismRound: 11,
    userName: `User ${700 + i}`,
    proposalText: `Proposal text for ${3000 + i}`,
    sourceReference: hierarchy,
  }))

  const criticismProposals: Proposal[] = Array.from({ length: 12 }, (_, i) => ({
    id: `PROP-${3100 + i}`,
    userId: `USER-${750 + i}`,
    submissionTime: new Date(),
    submissionRound: 9,
    criticismRound: 10,
    custodianCriticism: Math.floor(Math.random() * 10) + 3,
    criticismScore: (Math.random() * 10).toFixed(1),
    publicVote: Math.floor(Math.random() * 100),
    condition: "pending",
    userName: `User ${750 + i}`,
    proposalText: `Proposal text for ${3100 + i}`,
    sourceReference: hierarchy,
  }))

  const closedProposals: Proposal[] = Array.from({ length: 8 }, (_, i) => ({
    id: `PROP-${3200 + i}`,
    userId: `USER-${800 + i}`,
    submissionTime: new Date(),
    submissionRound: 8,
    criticismRound: 9,
    custodianCriticism: Math.floor(Math.random() * 10) + 3,
    criticismScore: (Math.random() * 10).toFixed(1),
    publicVote: Math.floor(Math.random() * 100),
    condition: Math.random() > 0.5 ? "approved" : "rejected",
    userName: `User ${800 + i}`,
    proposalText: `Proposal text for ${3200 + i}`,
    sourceReference: hierarchy,
  }))

  const getTableData = () => {
    switch (activeTab) {
      case "active":
        return activeProposals
      case "criticism":
        return criticismProposals
      case "closed":
        return closedProposals
      default:
        return []
    }
  }

  const displayData = getTableData()
  const totalPages = Math.ceil(displayData.length / itemsPerPage)
  const paginatedData = displayData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header with breadcrumb */}
        <div className="flex items-center gap-4 pb-4 border-b">
          <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold">Filtered Proposals</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Source: <span className="font-semibold">{hierarchyParts.join(" > ")}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border border-border bg-muted/30">
            <p className="text-xs text-muted-foreground mb-2">Active Proposals</p>
            <p className="text-2xl font-bold">{activeProposals.length}</p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-muted/30">
            <p className="text-xs text-muted-foreground mb-2">Under Criticism</p>
            <p className="text-2xl font-bold">{criticismProposals.length}</p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-muted/30">
            <p className="text-xs text-muted-foreground mb-2">Closed Proposals</p>
            <p className="text-2xl font-bold">{closedProposals.length}</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Tabs */}
          <div className="flex gap-4 border-b border-border">
            {(["active", "criticism", "closed"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab)
                  setCurrentPage(1)
                }}
                className={`pb-3 text-sm font-medium transition-colors relative capitalize ${
                  activeTab === tab ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === "criticism" ? "Under Criticism" : tab === "closed" ? "Closed" : "Active"}
                {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="rounded-lg border border-border overflow-hidden">
            {/* Warning note for under criticism tab */}
            {activeTab === "criticism" && (
              <div className="p-3 border-b border-border bg-yellow-500/10 text-xs text-yellow-700 dark:text-yellow-400">
                Note: Criticism scores are not finalized yet and can be changed until the end of this round.
              </div>
            )}

            <table className="w-full text-sm">
              <thead className="border-b border-border bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Proposal ID</th>
                  <th className="px-4 py-3 text-left font-medium">Submission Round</th>
                  <th className="px-4 py-3 text-left font-medium">Criticism Round</th>
                  {(activeTab === "criticism" || activeTab === "closed") && (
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
                    {(activeTab === "criticism" || activeTab === "closed") && (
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
                      {activeTab === "active" ? (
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
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, displayData.length)} of {displayData.length} proposals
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
                      pageNum === currentPage
                        ? "bg-blue-500 text-white border-blue-500"
                        : "border-border hover:bg-muted"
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
        </div>

        {/* Modal for Active Proposals Details */}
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
    </DashboardLayout>
  )
}
