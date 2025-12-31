"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ChevronLeft, ChevronRight } from "lucide-react"
import ProposalsTabsSection from "./ProposalsTabsSection" // Import the new component

interface Round {
  id: number
  startDate: Date
  endDate: Date
  status: "previous" | "current" | "upcoming"
  newProposals?: number
  underCriticism?: number
  newSubmitted?: number
  criticized?: number
}

export default function ProposalsPage() {
  const [rounds, setRounds] = useState<Round[]>([])
  const [selectedRoundId, setSelectedRoundId] = useState(10)
  const [selectedRound, setSelectedRound] = useState<Round | null>(null)
  const [timeLeft, setTimeLeft] = useState<string>("")

  // Initialize rounds once
  useEffect(() => {
    const now = new Date()
    const roundsData: Round[] = []
    const activeRoundId = 10

    for (let i = 0; i < 10; i++) {
      const roundId = activeRoundId - 5 + i
      const startDate = new Date(now)
      startDate.setDate(startDate.getDate() + (roundId - activeRoundId) * 7)

      const endDate = new Date(startDate)
      endDate.setDate(endDate.getDate() + 7)

      let status: "previous" | "current" | "upcoming"
      if (roundId === activeRoundId) status = "current"
      else if (roundId < activeRoundId) status = "previous"
      else status = "upcoming"

      roundsData.push({
        id: roundId,
        startDate,
        endDate,
        status,
        newProposals: status === "current" ? 12 : undefined,
        underCriticism: status === "current" ? 8 : undefined,
        newSubmitted: status === "previous" ? 15 : undefined,
        criticized: status === "previous" ? 10 : undefined,
      })
    }

    setRounds(roundsData)
  }, [])

  // Set selected round when rounds are loaded
  useEffect(() => {
    const round = rounds.find((r) => r.id === selectedRoundId)
    if (round) {
      setSelectedRound(round)
    }
  }, [selectedRoundId, rounds])

  // Calculate countdown
  useEffect(() => {
    if (!selectedRound) {
      setTimeLeft("Loading...")
      return
    }

    const updateTime = () => {
      const now = new Date()
      const diff = selectedRound.endDate.getTime() - now.getTime()

      if (diff <= 0) {
        setTimeLeft("Ended")
        return
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

      setTimeLeft(`${days}d ${hours}h ${minutes}m`)
    }

    updateTime() // Call immediately to avoid delay
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [selectedRound])

  const handlePrevRound = () => {
    const currentIndex = rounds.findIndex((r) => r.id === selectedRoundId)
    if (currentIndex > 0) {
      setSelectedRoundId(rounds[currentIndex - 1].id)
    }
  }

  const handleNextRound = () => {
    const currentIndex = rounds.findIndex((r) => r.id === selectedRoundId)
    if (currentIndex < rounds.length - 1) {
      setSelectedRoundId(rounds[currentIndex + 1].id)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "current":
        return "border-blue-500 bg-blue-500/10"
      case "previous":
        return "border-gray-500 bg-gray-500/10"
      case "upcoming":
        return "border-amber-500 bg-amber-500/10"
      default:
        return "border-border"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "current":
        return "bg-blue-500/20 text-blue-400"
      case "previous":
        return "bg-gray-500/20 text-gray-400"
      case "upcoming":
        return "bg-amber-500/20 text-amber-400"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Rounds Section */}
        <div
          className={`p-4 rounded-lg border ${selectedRound ? getStatusColor(selectedRound.status) : "border-border"}`}
        >
          {selectedRound && (
            <div className="space-y-4">
              {/* Round Navigation and Status */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrevRound}
                    disabled={rounds.length === 0 || rounds[0].id === selectedRoundId}
                    className="p-1.5 hover:bg-muted/50 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">Round {selectedRound.id}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusBadgeColor(selectedRound.status)}`}
                    >
                      {selectedRound.status === "current"
                        ? "Active"
                        : selectedRound.status === "previous"
                          ? "Finished"
                          : "Upcoming"}
                    </span>
                  </div>

                  <button
                    onClick={handleNextRound}
                    disabled={rounds.length === 0 || rounds[rounds.length - 1].id === selectedRoundId}
                    className="p-1.5 hover:bg-muted/50 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Time Left</p>
                  <p className="text-sm font-semibold">{timeLeft || "Loading..."}</p>
                </div>
              </div>

              {/* Date Range */}
              <p className="text-xs text-muted-foreground">
                {selectedRound.startDate.toLocaleDateString()} - {selectedRound.endDate.toLocaleDateString()}
              </p>

              {/* Stats Grid */}
              {selectedRound.status === "current" && (
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 rounded bg-muted/40">
                    <p className="text-xs text-muted-foreground mb-0.5">New Proposals</p>
                    <p className="text-lg font-bold">{selectedRound.newProposals}</p>
                  </div>
                  <div className="p-2 rounded bg-muted/40">
                    <p className="text-xs text-muted-foreground mb-0.5">Under Criticism</p>
                    <p className="text-lg font-bold">{selectedRound.underCriticism}</p>
                  </div>
                </div>
              )}

              {selectedRound.status === "previous" && (
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 rounded bg-muted/40">
                    <p className="text-xs text-muted-foreground mb-0.5">New Submitted</p>
                    <p className="text-lg font-bold">{selectedRound.newSubmitted}</p>
                  </div>
                  <div className="p-2 rounded bg-muted/40">
                    <p className="text-xs text-muted-foreground mb-0.5">Criticized</p>
                    <p className="text-lg font-bold">{selectedRound.criticized}</p>
                  </div>
                </div>
              )}

              {selectedRound.status === "upcoming" && (
                <p className="text-xs text-muted-foreground">Data will be available when round starts</p>
              )}
            </div>
          )}
        </div>

        {selectedRound && (selectedRound.status === "current" || selectedRound.status === "previous") && (
          <ProposalsTabsSection round={selectedRound} />
        )}
      </div>
    </DashboardLayout>
  )
}

interface Proposal {
  id: string
  userId: string
  submissionTime: Date
  submissionRound: number
  criticismRound: number
  totalCriticism?: number
  criticismScore?: number
}

interface ProposalsTabsSectionProps {
  round: Round
}

// Function ProposalsTabsSection is moved to a separate file ProposalsTabsSection.tsx
