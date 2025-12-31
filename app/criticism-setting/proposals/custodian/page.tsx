"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Trash2, Edit2, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import DashboardLayout from "@/components/dashboard-layout"

interface Factor {
  title: string
  description: string
  min: number
  max: number
}

interface CriticismStructure {
  factors: Factor[]
  createdAt: Date
}

export default function CustodianProposalCriticismPage() {
  const router = useRouter()
  const [isEnabled, setIsEnabled] = useState(false)
  const [currentStructure, setCurrentStructure] = useState<CriticismStructure | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [factors, setFactors] = useState<Factor[]>([{ title: "", description: "", min: 0, max: 5 }])
  const [history, setHistory] = useState<CriticismStructure[]>([])

  const handleAddFactor = () => {
    setFactors([...factors, { title: "", description: "", min: 0, max: 5 }])
  }

  const handleRemoveFactor = (index: number) => {
    setFactors(factors.filter((_, i) => i !== index))
  }

  const handleFactorChange = (
    index: number,
    field: "title" | "description" | "min" | "max",
    value: string | number,
  ) => {
    const updated = [...factors]
    updated[index] = {
      ...updated[index],
      [field]: field === "title" || field === "description" ? value : Number.parseFloat(String(value)),
    }
    setFactors(updated)
  }

  const handleSaveStructure = () => {
    if (factors.some((f) => !f.title.trim())) {
      alert("All factors must have a title")
      return
    }

    const newStructure: CriticismStructure = {
      factors,
      createdAt: new Date(),
    }

    if (currentStructure) {
      setHistory([...history, currentStructure])
    }

    setCurrentStructure(newStructure)
    setFactors([{ title: "", description: "", min: 0, max: 5 }])
    setIsDialogOpen(false)
  }

  const handleDeleteStructure = () => {
    if (currentStructure) {
      setHistory([...history, currentStructure])
    }
    setCurrentStructure(null)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-semibold">Custodian Proposal Criticism</h1>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Custodian Proposal Criticism</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {isEnabled ? "Enabled" : "Disabled"} - Custodians can submit numeric factor-based criticism
              </p>
            </div>
            <button
              onClick={() => setIsEnabled(!isEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isEnabled ? "bg-green-600" : "bg-muted"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </Card>

        {isEnabled && (
          <>
            <div className="space-y-3">
              <h2 className="text-lg font-semibold">Current Format</h2>
              {currentStructure ? (
                <Card className="p-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">Evaluation Factors</Label>
                      <div className="mt-3 space-y-3">
                        {currentStructure.factors.map((factor, idx) => (
                          <div key={idx} className="border rounded-lg p-3 space-y-2">
                            <div>
                              <p className="font-semibold text-sm">{factor.title}</p>
                              <p className="text-xs text-muted-foreground">{factor.description}</p>
                            </div>
                            <div className="text-xs bg-blue-900/30 text-blue-400 px-2 py-1 rounded w-fit">
                              Range: {factor.min} - {factor.max}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex justify-between items-end">
                      <p className="text-xs text-muted-foreground">
                        Created: {currentStructure.createdAt.toLocaleDateString()}
                      </p>
                      <div className="flex gap-2">
                        <Button variant="destructive" size="sm" onClick={handleDeleteStructure}>
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </Button>
                        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setFactors(currentStructure.factors)}>
                              <Edit2 className="h-4 w-4 mr-2" />
                              Edit Format
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-screen overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Edit Criticism Format</DialogTitle>
                              <DialogDescription>
                                Modify the evaluation factors for custodian criticism.
                              </DialogDescription>
                            </DialogHeader>
                            <DeclareCustodianFormatContent
                              factors={factors}
                              handleAddFactor={handleAddFactor}
                              handleRemoveFactor={handleRemoveFactor}
                              handleFactorChange={handleFactorChange}
                              handleSaveStructure={handleSaveStructure}
                            />
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card className="p-6">
                  <p className="text-muted-foreground mb-4">No criticism format has been declared yet.</p>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Declare Criticism Format
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-screen overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Declare Criticism Format</DialogTitle>
                        <DialogDescription>Define the evaluation factors for custodian criticism.</DialogDescription>
                      </DialogHeader>
                      <DeclareCustodianFormatContent
                        factors={factors}
                        handleAddFactor={handleAddFactor}
                        handleRemoveFactor={handleRemoveFactor}
                        handleFactorChange={handleFactorChange}
                        handleSaveStructure={handleSaveStructure}
                      />
                    </DialogContent>
                  </Dialog>
                </Card>
              )}
            </div>

            {history.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-lg font-semibold">Format History</h2>
                <Card className="p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b">
                        <tr>
                          <th className="text-left py-2 px-4 font-semibold">Created At</th>
                          <th className="text-left py-2 px-4 font-semibold">Factors Count</th>
                          <th className="text-left py-2 px-4 font-semibold">Range</th>
                        </tr>
                      </thead>
                      <tbody>
                        {history.map((struct, idx) => (
                          <tr key={idx} className="border-b hover:bg-muted/50">
                            <td className="py-2 px-4">{struct.createdAt.toLocaleDateString()}</td>
                            <td className="py-2 px-4">{struct.factors.length}</td>
                            <td className="py-2 px-4">
                              {struct.factors.length > 0 ? `${struct.factors[0].min} - ${struct.factors[0].max}` : "-"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

function DeclareCustodianFormatContent({
  factors,
  handleAddFactor,
  handleRemoveFactor,
  handleFactorChange,
  handleSaveStructure,
}: {
  factors: Factor[]
  handleAddFactor: () => void
  handleRemoveFactor: (index: number) => void
  handleFactorChange: (index: number, field: "title" | "description" | "min" | "max", value: string | number) => void
  handleSaveStructure: () => void
}) {
  return (
    <div className="space-y-6">
      <div>
        <Label className="font-semibold">Evaluation Factors</Label>
        <p className="text-xs text-muted-foreground mt-1">
          Define the factors custodians will use to evaluate proposals
        </p>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {factors.map((factor, idx) => (
          <div key={idx} className="border rounded-lg p-4 space-y-3">
            <div className="grid grid-cols-1 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground">Factor Title</Label>
                <Input
                  placeholder="e.g., Clarity"
                  value={factor.title}
                  onChange={(e) => handleFactorChange(idx, "title", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Description</Label>
                <Input
                  placeholder="e.g., How clear is the proposal?"
                  value={factor.description}
                  onChange={(e) => handleFactorChange(idx, "description", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground">Min Value</Label>
                  <Input
                    type="number"
                    value={factor.min}
                    onChange={(e) => handleFactorChange(idx, "min", Number.parseFloat(e.target.value))}
                    className="mt-1"
                  />
                </div>
                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground">Max Value</Label>
                  <Input
                    type="number"
                    value={factor.max}
                    onChange={(e) => handleFactorChange(idx, "max", Number.parseFloat(e.target.value))}
                    className="mt-1"
                  />
                </div>
                {factors.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveFactor(idx)}
                    className="text-destructive hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button variant="outline" onClick={handleAddFactor} className="w-full bg-transparent">
        <Plus className="h-4 w-4 mr-2" />
        Add Factor
      </Button>

      <Button onClick={handleSaveStructure} className="w-full">
        Save Criticism Format
      </Button>
    </div>
  )
}
