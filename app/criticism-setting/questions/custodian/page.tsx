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

interface BooleanOption {
  name: string
  score: number
}

interface CriticismStructure {
  type: "boolean"
  options: BooleanOption[]
  createdAt: Date
}

export default function CustodianQuestionCriticismPage() {
  const router = useRouter()
  const [isEnabled, setIsEnabled] = useState(false)
  const [currentStructure, setCurrentStructure] = useState<CriticismStructure | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [options, setOptions] = useState<BooleanOption[]>([
    { name: "Yes", score: 1 },
    { name: "No", score: 0 },
  ])
  const [history, setHistory] = useState<CriticismStructure[]>([])

  const handleAddOption = () => {
    setOptions([...options, { name: "", score: 0 }])
  }

  const handleRemoveOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index))
  }

  const handleOptionChange = (index: number, field: "name" | "score", value: string | number) => {
    const updated = [...options]
    updated[index] = {
      ...updated[index],
      [field]: field === "score" ? Number.parseFloat(String(value)) : value,
    }
    setOptions(updated)
  }

  const handleSaveStructure = () => {
    if (options.some((o) => !o.name.trim())) {
      alert("All options must have a name")
      return
    }

    const newStructure: CriticismStructure = {
      type: "boolean",
      options,
      createdAt: new Date(),
    }

    if (currentStructure) {
      setHistory([...history, currentStructure])
    }

    setCurrentStructure(newStructure)
    setOptions([
      { name: "Yes", score: 1 },
      { name: "No", score: 0 },
    ])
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
          <h1 className="text-2xl font-semibold">Custodian Question Criticism</h1>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Custodian Question Criticism</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {isEnabled ? "Enabled" : "Disabled"} - Custodians can submit boolean-based criticism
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
                      <Label className="text-sm text-muted-foreground">Boolean Options</Label>
                      <div className="mt-3 space-y-3">
                        {currentStructure.options.map((option, idx) => (
                          <div key={idx} className="border rounded-lg p-3 space-y-2">
                            <p className="font-semibold text-sm">{option.name}</p>
                            <div className="text-xs bg-blue-900/30 text-blue-400 px-2 py-1 rounded w-fit">
                              Score: {option.score}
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
                            <Button variant="outline" size="sm" onClick={() => setOptions(currentStructure.options)}>
                              <Edit2 className="h-4 w-4 mr-2" />
                              Edit Format
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-screen overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Edit Criticism Format</DialogTitle>
                              <DialogDescription>Modify the boolean options for custodian criticism.</DialogDescription>
                            </DialogHeader>
                            <DeclareBooleanFormatContent
                              options={options}
                              handleAddOption={handleAddOption}
                              handleRemoveOption={handleRemoveOption}
                              handleOptionChange={handleOptionChange}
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
                        <DialogDescription>Define the boolean options for custodian criticism.</DialogDescription>
                      </DialogHeader>
                      <DeclareBooleanFormatContent
                        options={options}
                        handleAddOption={handleAddOption}
                        handleRemoveOption={handleRemoveOption}
                        handleOptionChange={handleOptionChange}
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
                          <th className="text-left py-2 px-4 font-semibold">Options Count</th>
                        </tr>
                      </thead>
                      <tbody>
                        {history.map((struct, idx) => (
                          <tr key={idx} className="border-b hover:bg-muted/50">
                            <td className="py-2 px-4">{struct.createdAt.toLocaleDateString()}</td>
                            <td className="py-2 px-4">{struct.options.length}</td>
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

function DeclareBooleanFormatContent({
  options,
  handleAddOption,
  handleRemoveOption,
  handleOptionChange,
  handleSaveStructure,
}: {
  options: BooleanOption[]
  handleAddOption: () => void
  handleRemoveOption: (index: number) => void
  handleOptionChange: (index: number, field: "name" | "score", value: string | number) => void
  handleSaveStructure: () => void
}) {
  return (
    <div className="space-y-6">
      <div>
        <Label className="font-semibold">Boolean Options</Label>
        <p className="text-xs text-muted-foreground mt-1">
          Define the boolean options custodians will use to criticize questions
        </p>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {options.map((option, idx) => (
          <div key={idx} className="border rounded-lg p-4 space-y-3">
            <div className="grid grid-cols-1 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground">Option Name</Label>
                <Input
                  placeholder="e.g., Yes, No, Useful, Harmful"
                  value={option.name}
                  onChange={(e) => handleOptionChange(idx, "name", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground">Score Weight</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={option.score}
                    onChange={(e) => handleOptionChange(idx, "score", Number.parseFloat(e.target.value))}
                    className="mt-1"
                  />
                </div>
                {options.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveOption(idx)}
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

      <Button variant="outline" onClick={handleAddOption} className="w-full bg-transparent">
        <Plus className="h-4 w-4 mr-2" />
        Add Option
      </Button>

      <Button onClick={handleSaveStructure} className="w-full">
        Save Criticism Format
      </Button>
    </div>
  )
}
