"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Eye } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

export default function ProposalDetailsPage({ params }: { params: { id: string } }) {
  const [selectedCustodianCriticism, setSelectedCustodianCriticism] = useState<any>(null)

  // Mock proposal data - replace with real data fetching
  const proposal = {
    id: params.id,
    userId: "USER-501",
    submissionTime: new Date("2024-12-15 14:30:00"),
    submissionRound: 10,
    criticismRound: 11,
    custodianCriticism: 5,
    publicCriticism: 12,
    criticismScore: "8.5",
    publicVote: 87,
    condition: "approved" as const, // changed to approved for pie chart demo
    userName: "User Name 501",
    proposalText: `This is a detailed proposal text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
    sourceReference: "CH1-S2-Ss4-P20",
  }

  const custodianCriticismData = [
    {
      id: "CUST-001",
      criticismId: "CRIT-C001",
      score: 8.5,
      factualAccuracy: 9,
      relevanceToSection: 8,
      clarityReadability: 8.5,
      impactOnStructure: 8,
    },
    {
      id: "CUST-002",
      criticismId: "CRIT-C002",
      score: 7.8,
      factualAccuracy: 8,
      relevanceToSection: 7.5,
      clarityReadability: 8,
      impactOnStructure: 7.5,
    },
    {
      id: "CUST-003",
      criticismId: "CRIT-C003",
      score: 8.2,
      factualAccuracy: 8.5,
      relevanceToSection: 8,
      clarityReadability: 8,
      impactOnStructure: 8.2,
    },
  ]

  const publicCriticismData = [
    { userId: "USER-101", criticismId: "CRIT-P001", vote: "like" },
    { userId: "USER-102", criticismId: "CRIT-P002", vote: "dislike" },
    { userId: "USER-103", criticismId: "CRIT-P003", vote: "like" },
    { userId: "USER-104", criticismId: "CRIT-P004", vote: "like" },
    { userId: "USER-105", criticismId: "CRIT-P005", vote: "dislike" },
  ]

  const publicLikes = publicCriticismData.filter((item) => item.vote === "like").length
  const publicDislikes = publicCriticismData.filter((item) => item.vote === "dislike").length

  const effectData =
    proposal.condition === "approved" || proposal.condition === "rejected"
      ? [
          {
            name: "Custodian Criticism",
            value: 60,
            color: "hsl(var(--chart-1))",
          },
          {
            name: "Public Criticism",
            value: 40,
            color: "hsl(var(--chart-2))",
          },
        ]
      : null

  return (
    <DashboardLayout>
      <div className="space-y-4">
        {/* Back Button */}
        <Link href="/proposals" className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 text-sm">
          <ArrowLeft className="w-4 h-4" />
          Back to Proposals
        </Link>

        {/* Overview Section */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-muted-foreground font-medium mb-1">Proposal ID</p>
              <p className="font-semibold">{proposal.id}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium mb-1">Submission Round</p>
              <p className="font-semibold">Round {proposal.submissionRound}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium mb-1">Submission Time</p>
              <p className="font-semibold">
                {proposal.submissionTime.toLocaleDateString()} {proposal.submissionTime.toLocaleTimeString()}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium mb-1">Criticism Round</p>
              <p className="font-semibold">Round {proposal.criticismRound}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium mb-1">Custodians Criticism</p>
              <p className="font-semibold">{proposal.custodianCriticism}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium mb-1">Public Likes</p>
              <p className="font-semibold text-green-400">{publicLikes}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium mb-1">Public Dislikes</p>
              <p className="font-semibold text-red-400">{publicDislikes}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium mb-1">Condition</p>
              <p className="font-semibold capitalize">{proposal.condition}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium mb-1">Overall Score</p>
              <p className="font-semibold">{proposal.criticismScore}/10</p>
            </div>
          </div>
        </div>

        {/* Proposal Content Section */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-4">
          <div>
            <p className="text-muted-foreground font-medium mb-2">Proposal Text</p>
            <p className="text-sm leading-relaxed">{proposal.proposalText}</p>
          </div>
          <div>
            <p className="text-muted-foreground font-medium mb-2">Related Source</p>
            <p className="text-blue-500 font-semibold text-sm">{proposal.sourceReference}</p>
          </div>
        </div>

        {/* Criticism Tabs Section */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-lg font-semibold mb-4">Criticism Details</h2>
          <Tabs defaultValue="public" className="space-y-4">
            <TabsList>
              <TabsTrigger value="public">Public Criticism</TabsTrigger>
              <TabsTrigger value="custodian">Custodian Criticism</TabsTrigger>
            </TabsList>

            <TabsContent value="public" className="space-y-4">
              <div className="border border-border rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">User ID</th>
                      <th className="px-4 py-3 text-left font-semibold">Criticism ID</th>
                      <th className="px-4 py-3 text-left font-semibold">Vote</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {publicCriticismData.map((item) => (
                      <tr key={item.criticismId} className="hover:bg-muted/50">
                        <td className="px-4 py-3">{item.userId}</td>
                        <td className="px-4 py-3">{item.criticismId}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                              item.vote === "like" ? "bg-green-900/30 text-green-400" : "bg-red-900/30 text-red-400"
                            }`}
                          >
                            {item.vote === "like" ? "Like" : "Dislike"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="custodian" className="space-y-4">
              <div className="border border-border rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Custodian ID</th>
                      <th className="px-4 py-3 text-left font-semibold">Criticism ID</th>
                      <th className="px-4 py-3 text-left font-semibold">Score</th>
                      <th className="px-4 py-3 text-left font-semibold">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {custodianCriticismData.map((item) => (
                      <tr key={item.criticismId} className="hover:bg-muted/50">
                        <td className="px-4 py-3">{item.id}</td>
                        <td className="px-4 py-3">{item.criticismId}</td>
                        <td className="px-4 py-3">
                          <span className="font-semibold text-blue-400">{item.score}/10</span>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => setSelectedCustodianCriticism(item)}
                            className="p-1 hover:bg-muted rounded transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {effectData && (
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-lg font-semibold mb-4">Criticism Impact on Decision</h2>
            <div className="flex justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={effectData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {effectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {selectedCustodianCriticism && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full mx-4 space-y-4">
              <h3 className="text-lg font-semibold">Criticism Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground font-medium mb-1">Criticism ID</p>
                  <p>{selectedCustodianCriticism.criticismId}</p>
                </div>
                <div>
                  <p className="text-muted-foreground font-medium mb-1">Overall Score</p>
                  <p className="font-semibold text-blue-400">{selectedCustodianCriticism.score}/10</p>
                </div>
                <div className="border-t border-border pt-3">
                  <p className="text-muted-foreground font-medium mb-3">Scoring Breakdown</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Factual Accuracy</span>
                      <span className="font-semibold">{selectedCustodianCriticism.factualAccuracy}/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Relevance to Section</span>
                      <span className="font-semibold">{selectedCustodianCriticism.relevanceToSection}/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Clarity & Readability</span>
                      <span className="font-semibold">{selectedCustodianCriticism.clarityReadability}/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Impact on Overall Structure</span>
                      <span className="font-semibold">{selectedCustodianCriticism.impactOnStructure}/10</span>
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedCustodianCriticism(null)}
                className="w-full bg-muted hover:bg-muted/80 px-4 py-2 rounded font-medium text-sm transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
