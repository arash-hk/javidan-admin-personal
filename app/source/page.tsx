"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Pencil, Plus, ChevronRight, ChevronDown, FileText, BookOpen, FolderOpen, Folder } from "lucide-react"
import { useState } from "react"

type TreeNode = {
  id: string
  type: "Ch" | "S" | "Ss" | "P"
  title: string
  version?: string
  children: TreeNode[]
  isExpanded?: boolean
  number?: number
}

export default function SourcePage() {
  const [treeData, setTreeData] = useState<TreeNode[]>([
    {
      id: "1",
      type: "Ch",
      title: "Introduction",
      number: 1,
      children: [
        {
          id: "1-1",
          type: "S",
          title: "Getting Started",
          number: 1,
          children: [
            {
              id: "1-1-1",
              type: "Ss",
              title: "Basic Concepts",
              number: 1,
              children: [
                {
                  id: "1-1-1-1",
                  type: "P",
                  title: "Overview",
                  version: "1.0",
                  number: 1,
                  children: [],
                },
              ],
            },
          ],
        },
      ],
    },
  ])

  const [editingNode, setEditingNode] = useState<{ id: string; title: string; version?: string } | null>(null)
  const [addingNode, setAddingNode] = useState<{ parentId: string; type: "Ch" | "S" | "Ss" | "P" } | null>(null)
  const [newNodeTitle, setNewNodeTitle] = useState("")
  const [newNodeVersion, setNewNodeVersion] = useState("")

  const getNodeNumber = (nodes: TreeNode[], nodeId: string, type: string): number => {
    let count = 0
    for (const node of nodes) {
      if (node.type === type) {
        count++
        if (node.id === nodeId) return count
      }
    }
    return count + 1
  }

  const toggleExpand = (nodeId: string) => {
    const updateNode = (nodes: TreeNode[]): TreeNode[] => {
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
    setTreeData(updateNode(treeData))
  }

  const handleEdit = (node: TreeNode) => {
    setEditingNode({ id: node.id, title: node.title, version: node.version })
  }

  const saveEdit = () => {
    if (!editingNode) return

    const updateNode = (nodes: TreeNode[]): TreeNode[] => {
      return nodes.map((node) => {
        if (node.id === editingNode.id) {
          return { ...node, title: editingNode.title, version: editingNode.version }
        }
        if (node.children.length > 0) {
          return { ...node, children: updateNode(node.children) }
        }
        return node
      })
    }
    setTreeData(updateNode(treeData))
    setEditingNode(null)
  }

  const cancelEdit = () => {
    setEditingNode(null)
  }

  const handleAdd = (parentId: string | null, type: "Ch" | "S" | "Ss" | "P") => {
    setAddingNode({ parentId: parentId || "root", type })
    setNewNodeTitle("")
    setNewNodeVersion("")
  }

  const saveNewNode = () => {
    if (!addingNode || !newNodeTitle.trim()) return

    const newNode: TreeNode = {
      id: Date.now().toString(),
      type: addingNode.type,
      title: newNodeTitle,
      version: addingNode.type === "P" ? newNodeVersion : undefined,
      children: [],
      number: 1,
    }

    if (addingNode.parentId === "root") {
      newNode.number = treeData.filter((n) => n.type === "Ch").length + 1
      setTreeData([...treeData, newNode])
    } else {
      const addToNode = (nodes: TreeNode[]): TreeNode[] => {
        return nodes.map((node) => {
          if (node.id === addingNode.parentId) {
            newNode.number = node.children.filter((n) => n.type === addingNode.type).length + 1
            return { ...node, children: [...node.children, newNode], isExpanded: true }
          }
          if (node.children.length > 0) {
            return { ...node, children: addToNode(node.children) }
          }
          return node
        })
      }
      setTreeData(addToNode(treeData))
    }

    setAddingNode(null)
    setNewNodeTitle("")
    setNewNodeVersion("")
  }

  const cancelAdd = () => {
    setAddingNode(null)
    setNewNodeTitle("")
    setNewNodeVersion("")
  }

  const getNodeIcon = (type: string, isExpanded: boolean) => {
    switch (type) {
      case "Ch":
        return isExpanded ? <BookOpen className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />
      case "S":
        return isExpanded ? <FolderOpen className="h-4 w-4" /> : <Folder className="h-4 w-4" />
      case "Ss":
        return isExpanded ? <FolderOpen className="h-4 w-4" /> : <Folder className="h-4 w-4" />
      case "P":
        return <FileText className="h-4 w-4" />
      default:
        return null
    }
  }

  const getNextAllowedType = (type: "Ch" | "S" | "Ss" | "P"): ("Ch" | "S" | "Ss" | "P")[] => {
    switch (type) {
      case "Ch":
        return ["S"]
      case "S":
        return ["Ss"]
      case "Ss":
        return ["P"]
      default:
        return []
    }
  }

  const renderTree = (nodes: TreeNode[], level = 0) => {
    return nodes.map((node) => (
      <div key={node.id}>
        <div
          className="flex items-center gap-2 py-2 px-3 hover:bg-muted/50 rounded-md group transition-colors"
          style={{ paddingLeft: `${level * 24 + 12}px` }}
        >
          {node.children.length > 0 ? (
            <button onClick={() => toggleExpand(node.id)} className="hover:bg-muted rounded p-0.5">
              {node.isExpanded ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              )}
            </button>
          ) : (
            <div className="w-5" />
          )}

          <div className="text-muted-foreground">{getNodeIcon(node.type, node.isExpanded || false)}</div>

          {editingNode?.id === node.id ? (
            <div className="flex items-center gap-2 flex-1">
              <span className="text-xs font-medium text-primary px-2 py-0.5 bg-primary/10 rounded">
                {node.type}
                {node.number}
              </span>
              {node.type === "P" ? (
                <Textarea
                  value={editingNode.title}
                  onChange={(e) => setEditingNode({ ...editingNode, title: e.target.value })}
                  className="flex-1 min-h-[80px]"
                  placeholder="Content"
                />
              ) : (
                <Input
                  value={editingNode.title}
                  onChange={(e) => setEditingNode({ ...editingNode, title: e.target.value })}
                  className="h-8 flex-1"
                  placeholder="Title"
                />
              )}
              {node.type === "P" && (
                <>
                  <span className="text-xs text-muted-foreground">V:</span>
                  <Input
                    value={editingNode.version || ""}
                    onChange={(e) => setEditingNode({ ...editingNode, version: e.target.value })}
                    className="h-8 w-20"
                    placeholder="Version"
                  />
                </>
              )}
              <Button onClick={saveEdit} size="sm" className="h-8">
                Submit
              </Button>
              <Button onClick={cancelEdit} size="sm" variant="outline" className="h-8 bg-transparent">
                Cancel
              </Button>
            </div>
          ) : (
            <>
              <span className="text-xs font-medium text-primary px-2 py-0.5 bg-primary/10 rounded">
                {node.type}
                {node.number}
              </span>
              <span className="text-sm">{node.title}</span>
              {node.version && (
                <span className="text-xs text-muted-foreground">
                  V: <span className="text-foreground">{node.version}</span>
                </span>
              )}
              <button
                onClick={() => handleEdit(node)}
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity hover:bg-muted rounded p-1.5"
              >
                <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
              {getNextAllowedType(node.type).map((allowedType) => (
                <button
                  key={allowedType}
                  onClick={() => handleAdd(node.id, allowedType)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-muted rounded p-1.5"
                  title={`Add ${allowedType}`}
                >
                  <Plus className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              ))}
            </>
          )}
        </div>

        {addingNode?.parentId === node.id && (
          <div
            className="flex items-center gap-2 py-2 px-3 bg-muted/30 rounded-md mb-1"
            style={{ paddingLeft: `${(level + 1) * 24 + 12}px` }}
          >
            <div className="w-5" />
            <div className="text-muted-foreground">{getNodeIcon(addingNode.type, false)}</div>
            <span className="text-xs font-medium text-primary px-2 py-0.5 bg-primary/10 rounded">
              {addingNode.type}
            </span>
            {addingNode.type === "P" ? (
              <Textarea
                value={newNodeTitle}
                onChange={(e) => setNewNodeTitle(e.target.value)}
                className="flex-1 min-h-[80px]"
                placeholder="Content"
                autoFocus
              />
            ) : (
              <Input
                value={newNodeTitle}
                onChange={(e) => setNewNodeTitle(e.target.value)}
                className="h-8 flex-1"
                placeholder="Title"
                autoFocus
              />
            )}
            {addingNode.type === "P" && (
              <>
                <span className="text-xs text-muted-foreground">V:</span>
                <Input
                  value={newNodeVersion}
                  onChange={(e) => setNewNodeVersion(e.target.value)}
                  className="h-8 w-20"
                  placeholder="Version"
                />
              </>
            )}
            <Button onClick={saveNewNode} size="sm" className="h-8">
              Submit
            </Button>
            <Button onClick={cancelAdd} size="sm" variant="outline" className="h-8 bg-transparent">
              Cancel
            </Button>
          </div>
        )}

        {node.isExpanded && node.children.length > 0 && renderTree(node.children, level + 1)}
      </div>
    ))
  }

  return (
    <DashboardLayout>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Initial Source</CardTitle>
              <CardDescription>
                Hierarchical tree: Chapter (Ch) → Session (S) → Sub-Session (Ss) → Paragraph (P)
              </CardDescription>
            </div>
            <Button onClick={() => handleAdd(null, "Ch")} className="gap-2" size="sm">
              <Plus className="h-4 w-4" />
              Add Chapter
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {addingNode?.parentId === "root" && (
            <div className="flex items-center gap-2 py-2 px-3 bg-muted/30 rounded-md mb-4">
              <div className="w-5" />
              <div className="text-muted-foreground">{getNodeIcon(addingNode.type, false)}</div>
              <span className="text-xs font-medium text-primary px-2 py-0.5 bg-primary/10 rounded">
                {addingNode.type}
              </span>
              <Input
                value={newNodeTitle}
                onChange={(e) => setNewNodeTitle(e.target.value)}
                className="h-8 flex-1"
                placeholder="Title"
                autoFocus
              />
              {addingNode.type === "P" && (
                <>
                  <span className="text-xs text-muted-foreground">V:</span>
                  <Input
                    value={newNodeVersion}
                    onChange={(e) => setNewNodeVersion(e.target.value)}
                    className="h-8 w-20"
                    placeholder="Version"
                  />
                </>
              )}
              <Button onClick={saveNewNode} size="sm" className="h-8">
                Submit
              </Button>
              <Button onClick={cancelAdd} size="sm" variant="outline" className="h-8 bg-transparent">
                Cancel
              </Button>
            </div>
          )}
          <div className="space-y-1">{renderTree(treeData)}</div>
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}
