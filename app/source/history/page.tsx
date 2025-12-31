"use client"

import type React from "react"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ChevronDown, ChevronRight, Check, X } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

type HistoryNode = {
  id: string
  type: "Ch" | "S" | "Ss" | "P"
  title: string
  version?: string
  number?: number
  children: HistoryNode[]
  isExpanded?: boolean
  activeProposals?: number
  underCriticismProposals?: number
  closedProposals?: number
}

export default function SourceHistoryPage() {
  const router = useRouter()
  const [historyData, setHistoryData] = useState<HistoryNode[]>([
    {
      id: "1",
      type: "Ch",
      title: "Epistemology and Knowledge",
      number: 1,
      activeProposals: 5,
      underCriticismProposals: 3,
      closedProposals: 2,
      isExpanded: true,
      children: [
        {
          id: "1-1",
          type: "S",
          title: "Foundations of Knowledge",
          number: 1,
          activeProposals: 3,
          underCriticismProposals: 2,
          closedProposals: 1,
          isExpanded: true,
          children: [
            {
              id: "1-1-1",
              type: "Ss",
              title: "What is Knowledge",
              number: 1,
              activeProposals: 2,
              underCriticismProposals: 1,
              closedProposals: 1,
              isExpanded: true,
              children: [
                {
                  id: "1-1-1-1",
                  type: "P",
                  title: "Definition and Concepts",
                  version: "1.0",
                  number: 1,
                  activeProposals: 1,
                  underCriticismProposals: 1,
                  closedProposals: 0,
                  children: [],
                },
                {
                  id: "1-1-1-2",
                  type: "P",
                  title: "Justified True Belief",
                  version: "2.1",
                  number: 2,
                  activeProposals: 1,
                  underCriticismProposals: 0,
                  closedProposals: 1,
                  children: [],
                },
              ],
            },
            {
              id: "1-1-2",
              type: "Ss",
              title: "Sources of Knowledge",
              number: 2,
              activeProposals: 1,
              underCriticismProposals: 1,
              closedProposals: 0,
              children: [
                {
                  id: "1-1-2-1",
                  type: "P",
                  title: "Empiricism vs Rationalism",
                  version: "1.5",
                  number: 1,
                  activeProposals: 1,
                  underCriticismProposals: 0,
                  closedProposals: 0,
                  children: [],
                },
                {
                  id: "1-1-2-2",
                  type: "P",
                  title: "Sensation and Perception",
                  version: "1.3",
                  number: 2,
                  activeProposals: 0,
                  underCriticismProposals: 1,
                  closedProposals: 0,
                  children: [],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "2",
      type: "Ch",
      title: "Logic and Reasoning",
      number: 2,
      activeProposals: 6,
      underCriticismProposals: 4,
      closedProposals: 3,
      isExpanded: true,
      children: [
        {
          id: "2-1",
          type: "S",
          title: "Formal Logic",
          number: 1,
          activeProposals: 3,
          underCriticismProposals: 2,
          closedProposals: 1,
          isExpanded: true,
          children: [
            {
              id: "2-1-1",
              type: "Ss",
              title: "Propositional Logic",
              number: 1,
              activeProposals: 2,
              underCriticismProposals: 1,
              closedProposals: 1,
              children: [
                {
                  id: "2-1-1-1",
                  type: "P",
                  title: "Basic Operators and Truth Tables",
                  version: "1.0",
                  number: 1,
                  activeProposals: 1,
                  underCriticismProposals: 0,
                  closedProposals: 0,
                  children: [],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "3",
      type: "Ch",
      title: "Metaphysics and Reality",
      number: 3,
      activeProposals: 4,
      underCriticismProposals: 2,
      closedProposals: 1,
      children: [
        {
          id: "3-1",
          type: "S",
          title: "Being and Existence",
          number: 1,
          activeProposals: 4,
          underCriticismProposals: 2,
          closedProposals: 1,
          children: [
            {
              id: "3-1-1",
              type: "Ss",
              title: "Ontology",
              number: 1,
              activeProposals: 4,
              underCriticismProposals: 2,
              closedProposals: 1,
              children: [
                {
                  id: "3-1-1-1",
                  type: "P",
                  title: "Categories of Being",
                  version: "1.0",
                  number: 1,
                  activeProposals: 2,
                  underCriticismProposals: 1,
                  closedProposals: 0,
                  children: [],
                },
                {
                  id: "3-1-1-2",
                  type: "P",
                  title: "Substance and Essence",
                  version: "1.4",
                  number: 2,
                  activeProposals: 2,
                  underCriticismProposals: 1,
                  closedProposals: 1,
                  children: [],
                },
              ],
            },
          ],
        },
      ],
    },
  ])

  const toggleExpand = (nodeId: string) => {
    const updateNode = (nodes: HistoryNode[]): HistoryNode[] => {
      return nodes.map((node) => {
        if (node.id === nodeId) {
          return { ...node, isExpanded: !node.isExpanded }
        }
        if (node.children.length > 0) {
          return { ...node, children: updateNode(node.children) }
        }
        return node
      })
    }
    setHistoryData(updateNode(historyData))
  }

  const getPaddingClass = (type: string) => {
    switch (type) {
      case "Ch":
        return "pl-0"
      case "S":
        return "pl-4" // Changed from pl-6 to pl-4 (16px indentation)
      case "Ss":
        return "pl-8" // Changed from pl-12 to pl-8 (32px indentation total)
      case "P":
        return "pl-12" // Changed from pl-18 to pl-12 (48px indentation total)
      default:
        return ""
    }
  }

  const buildSourceHierarchy = (node: HistoryNode, parentPath = ""): string => {
    const currentPath = `${parentPath}${node.type}${node.number}-`.replace(/^-/, "")
    return currentPath
  }

  const handleBadgesClick = (node: HistoryNode, ancestors = "") => {
    const fullPath = `${ancestors}${node.type}${node.number}`
    router.push(`/proposals/by-source/${fullPath}`)
  }

  const renderContent = (nodes: HistoryNode[], ancestors = ""): React.ReactNode => {
    return (
      <>
        {nodes.map((node) => (
          <div key={node.id} className={getPaddingClass(node.type)}>
            {node.type === "Ch" && (
              <div className="flex items-center justify-between gap-3 mb-1 pr-4 hover:bg-muted/50 rounded px-2 py-1 transition-colors">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => toggleExpand(node.id)}
                    className="flex items-center gap-2 hover:text-primary transition-colors flex-shrink-0"
                  >
                    {node.isExpanded ? (
                      <ChevronDown className="h-5 w-5 text-primary" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    )}
                    <h1 className="text-base font-semibold text-foreground">
                      {node.title} <span className="text-xs font-normal text-muted-foreground">(CH{node.number})</span>
                    </h1>
                  </button>
                </div>
                <div
                  className="flex items-center gap-2 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => handleBadgesClick(node, ancestors)}
                >
                  {node.activeProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-xs text-foreground">{node.activeProposals}</span>
                    </div>
                  )}
                  {node.underCriticismProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <span className="text-amber-500 font-bold text-lg">!</span>
                      <span className="text-xs text-foreground">{node.underCriticismProposals}</span>
                    </div>
                  )}
                  {node.closedProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <X className="h-4 w-4 text-neutral-500" />
                      <span className="text-xs text-foreground">{node.closedProposals}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            {node.type === "S" && (
              <div className="flex items-center justify-between gap-3 mb-1 pr-4 hover:bg-muted/50 rounded px-2 py-1 transition-colors">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => toggleExpand(node.id)}
                    className="flex items-center gap-2 hover:text-primary transition-colors flex-shrink-0"
                  >
                    {node.isExpanded ? (
                      <ChevronDown className="h-5 w-5 text-primary" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    )}
                    <h2 className="text-sm font-medium text-foreground">
                      {node.title} <span className="text-xs font-normal text-muted-foreground">(S{node.number})</span>
                    </h2>
                  </button>
                </div>
                <div
                  className="flex items-center gap-2 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => handleBadgesClick(node, ancestors)}
                >
                  {node.activeProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-xs text-foreground">{node.activeProposals}</span>
                    </div>
                  )}
                  {node.underCriticismProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <span className="text-amber-500 font-bold text-lg">!</span>
                      <span className="text-xs text-foreground">{node.underCriticismProposals}</span>
                    </div>
                  )}
                  {node.closedProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <X className="h-4 w-4 text-neutral-500" />
                      <span className="text-xs text-foreground">{node.closedProposals}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            {node.type === "Ss" && (
              <div className="flex items-center justify-between gap-3 mb-1 pr-4 hover:bg-muted/50 rounded px-2 py-1 transition-colors">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => toggleExpand(node.id)}
                    className="flex items-center gap-2 hover:text-primary transition-colors flex-shrink-0"
                  >
                    {node.isExpanded ? (
                      <ChevronDown className="h-5 w-5 text-primary" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    )}
                    <h3 className="text-xs font-normal text-muted-foreground">
                      {node.title} <span className="text-xs font-normal text-muted-foreground">(Ss{node.number})</span>
                    </h3>
                  </button>
                </div>
                <div
                  className="flex items-center gap-2 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => handleBadgesClick(node, ancestors)}
                >
                  {node.activeProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-xs text-foreground">{node.activeProposals}</span>
                    </div>
                  )}
                  {node.underCriticismProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <span className="text-amber-500 font-bold text-lg">!</span>
                      <span className="text-xs text-foreground">{node.underCriticismProposals}</span>
                    </div>
                  )}
                  {node.closedProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <X className="h-4 w-4 text-neutral-500" />
                      <span className="text-xs text-foreground">{node.closedProposals}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            {node.type === "P" && (
              <div className="flex items-start justify-between gap-3 mb-1 pr-4 hover:bg-muted/50 rounded px-2 py-1 transition-colors">
                <h4 className="text-xs font-normal text-muted-foreground italic flex-1">
                  {node.title}{" "}
                  <span className="text-xs font-normal text-muted-foreground">
                    (P{node.number}) v{node.version}
                  </span>
                </h4>
                <div
                  className="flex items-center gap-2 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => handleBadgesClick(node, ancestors)}
                >
                  {node.activeProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-xs text-foreground">{node.activeProposals}</span>
                    </div>
                  )}
                  {node.underCriticismProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <span className="text-amber-500 font-bold text-lg">!</span>
                      <span className="text-xs text-foreground">{node.underCriticismProposals}</span>
                    </div>
                  )}
                  {node.closedProposals !== undefined && (
                    <div className="flex items-center gap-1">
                      <X className="h-4 w-4 text-neutral-500" />
                      <span className="text-xs text-foreground">{node.closedProposals}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {node.type === "P" && (
              <p className="text-base leading-relaxed text-foreground mb-2 pr-24">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            )}

            {node.isExpanded &&
              node.children.length > 0 &&
              renderContent(node.children, `${ancestors}${node.type}${node.number}-`)}
          </div>
        ))}
      </>
    )
  }

  return (
    <DashboardLayout>
      <div className="flex gap-6 h-full">
        <main className="w-full">
          <div className="prose prose-sm dark:prose-invert max-w-none">{renderContent(historyData)}</div>
        </main>
      </div>
    </DashboardLayout>
  )
}
