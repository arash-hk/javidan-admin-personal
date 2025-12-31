"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Plus, Edit2, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import DashboardLayout from "@/components/dashboard-layout"

// Mock data for criticism structure
const mockCriticismStructures = [
  {
    id: 1,
    type: "boolean",
    options: [
      { label: "Like", value: "like", weight: 1 },
      { label: "Dislike", value: "dislike", weight: 1 },
    ],
    createdAt: new Date("2024-12-20"),
    isCurrent: false,
  },
  {
    id: 2,
    type: "number",
    range: { min: 0, max: 5 },
    labels: {
      0: { label: "Poor", weight: 1 },
      1: { label: "Fair", weight: 1 },
      2: { label: "Good", weight: 1 },
      3: { label: "Very Good", weight: 1 },
      4: { label: "Excellent", weight: 1 },
      5: { label: "Outstanding", weight: 1 },
    },
    createdAt: new Date("2024-12-25"),
    isCurrent: true,
  },
]

export default function PublicProposalCriticismPage() {
  const router = useRouter()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isEnabled, setIsEnabled] = useState(true)
  const [currentStructure, setCurrentStructure] = useState<(typeof mockCriticismStructures)[0] | null>(null)
  const [structureHistory, setStructureHistory] = useState<(typeof mockCriticismStructures)[]>([])
  const [formatType, setFormatType] = useState("boolean")
  const [booleanOptions, setBooleanOptions] = useState<Array<{ label: string; value: string; weight: number }>>([
    { label: "", value: "", weight: 1 },
  ])
  const [numberRange, setNumberRange] = useState({ min: 0, max: 5 })
  const [numberLabels, setNumberLabels] = useState<Record<number, { label: string; weight: number }>>({
    0: { label: "", weight: 1 },
    1: { label: "", weight: 1 },
    2: { label: "", weight: 1 },
    3: { label: "", weight: 1 },
    4: { label: "", weight: 1 },
    5: { label: "", weight: 1 },
  })

  const handleAddOption = () => {
    setBooleanOptions([...booleanOptions, { label: "", value: "", weight: 1 }])
  }

  const handleRemoveOption = (index: number) => {
    setBooleanOptions(booleanOptions.filter((_, i) => i !== index))
  }

  const handleOptionChange = (index: number, field: "label" | "value" | "weight", val: string | number) => {
    const updated = [...booleanOptions]
    updated[index][field] = val as never
    setBooleanOptions(updated)
  }

  const handleNumberLabelChange = (score: number, field: "label" | "weight", val: string | number) => {
    setNumberLabels({
      ...numberLabels,
      [score]: {
        ...numberLabels[score],
        [field]: val,
      },
    })
  }

  const handleSaveStructure = () => {
    const newStructure = {
      id: Math.random(),
      type: formatType,
      ...(formatType === "boolean"
        ? { options: booleanOptions }
        : {
            range: numberRange,
            labels: Object.fromEntries(Object.entries(numberLabels).map(([k, v]) => [k, v.label])),
          }),
      createdAt: new Date(),
      isCurrent: true,
    }

    const updatedHistory = structureHistory.map((s) => ({ ...s, isCurrent: false }))
    setStructureHistory([...updatedHistory, newStructure])
    setCurrentStructure(newStructure)
    setIsDialogOpen(false)

    setFormatType("boolean")
    setBooleanOptions([{ label: "", value: "", weight: 1 }])
    setNumberLabels({
      0: { label: "", weight: 1 },
      1: { label: "", weight: 1 },
      2: { label: "", weight: 1 },
      3: { label: "", weight: 1 },
      4: { label: "", weight: 1 },
      5: { label: "", weight: 1 },
    })
  }

  const handleDeleteStructure = () => {
    setStructureHistory(structureHistory.map((s) => ({ ...s, isCurrent: false })))
    setCurrentStructure(null)
  }

  const handleNumberRangeChange = (field: "min" | "max", val: number) => {
    const newMin = field === "min" ? val : numberRange.min
    const newMax = field === "max" ? val : numberRange.max

    setNumberRange({ min: newMin, max: newMax })

    // Regenerate labels if range changed
    if (field === "max" && val !== numberRange.max) {
      const newLabels: Record<number, { label: string; weight: number }> = {}
      for (let i = newMin; i <= newMax; i++) {
        newLabels[i] = numberLabels[i] || { label: "", weight: 1 }
      }
      setNumberLabels(newLabels)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-semibold">Public Proposal Criticism Format</h1>
        </div>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Public Proposal Criticism</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {isEnabled ? "Enabled" : "Disabled"} - Public users can submit criticism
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
                      <Label className="text-sm text-muted-foreground">Format Type</Label>
                      <p className="mt-1 font-semibold capitalize">{currentStructure.type}</p>
                    </div>

                    {currentStructure.type === "boolean" && (
                      <div>
                        <Label className="text-sm text-muted-foreground">Options</Label>
                        <div className="mt-2 space-y-2">
                          {currentStructure.options.map((opt, idx) => (
                            <div key={idx} className="flex gap-3 text-sm items-center">
                              <span className="rounded bg-muted px-2 py-1">{opt.label}</span>
                              <span className="text-muted-foreground">({opt.value})</span>
                              <span className="text-xs bg-blue-900/30 text-blue-400 px-2 py-1 rounded">
                                Weight: {opt.weight}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {currentStructure.type === "number" && (
                      <div>
                        <Label className="text-sm text-muted-foreground">Range & Labels</Label>
                        <div className="mt-2 space-y-2">
                          <p className="text-sm">
                            Range:{" "}
                            <span className="font-semibold">
                              {currentStructure.range.min} - {currentStructure.range.max}
                            </span>
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            {Object.entries(currentStructure.labels).map(([score, label]) => (
                              <div key={score} className="flex gap-2 text-sm items-center">
                                <span className="rounded bg-muted px-2 py-1">{score}</span>
                                <span className="text-muted-foreground flex-1">{label}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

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
                            <Button variant="outline" size="sm">
                              <Edit2 className="h-4 w-4 mr-2" />
                              Edit Format
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-screen overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Edit Criticism Format</DialogTitle>
                              <DialogDescription>Modify the format for public criticism.</DialogDescription>
                            </DialogHeader>
                            <DeclareFormatContent
                              formatType={formatType}
                              setFormatType={setFormatType}
                              booleanOptions={booleanOptions}
                              numberRange={numberRange}
                              numberLabels={numberLabels}
                              handleAddOption={handleAddOption}
                              handleRemoveOption={handleRemoveOption}
                              handleOptionChange={handleOptionChange}
                              handleNumberLabelChange={handleNumberLabelChange}
                              handleSaveStructure={handleSaveStructure}
                              handleNumberRangeChange={handleNumberRangeChange}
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
                        <DialogDescription>Choose the format for public criticism.</DialogDescription>
                      </DialogHeader>
                      <DeclareFormatContent
                        formatType={formatType}
                        setFormatType={setFormatType}
                        booleanOptions={booleanOptions}
                        numberRange={numberRange}
                        numberLabels={numberLabels}
                        handleAddOption={handleAddOption}
                        handleRemoveOption={handleRemoveOption}
                        handleOptionChange={handleOptionChange}
                        handleNumberLabelChange={handleNumberLabelChange}
                        handleSaveStructure={handleSaveStructure}
                        handleNumberRangeChange={handleNumberRangeChange}
                      />
                    </DialogContent>
                  </Dialog>
                </Card>
              )}
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-semibold">Format Change History</h2>
              <Card className="overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="border-b bg-muted">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Format Type</th>
                      <th className="px-4 py-3 text-left font-semibold">Configuration</th>
                      <th className="px-4 py-3 text-left font-semibold">Created At</th>
                      <th className="px-4 py-3 text-left font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {structureHistory.map((structure) => (
                      <tr key={structure.id} className="border-b hover:bg-muted/50">
                        <td className="px-4 py-3 capitalize font-semibold">{structure.type}</td>
                        <td className="px-4 py-3 text-sm">
                          {structure.type === "boolean"
                            ? structure.options.map((o) => o.label).join(", ")
                            : `${structure.range.min} - ${structure.range.max}`}
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {structure.createdAt.toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          {structure.isCurrent ? (
                            <span className="inline-flex items-center rounded-full bg-green-900/30 px-2 py-1 text-xs font-semibold text-green-400">
                              Current
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-muted px-2 py-1 text-xs font-semibold text-muted-foreground">
                              Previous
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

function DeclareFormatContent({
  formatType,
  setFormatType,
  booleanOptions,
  numberRange,
  numberLabels,
  handleAddOption,
  handleRemoveOption,
  handleOptionChange,
  handleNumberLabelChange,
  handleSaveStructure,
  handleNumberRangeChange,
}: {
  formatType: string
  setFormatType: (type: string) => void
  booleanOptions: Array<{ label: string; value: string; weight: number }>
  numberRange: { min: number; max: number }
  numberLabels: Record<number, { label: string; weight: number }>
  handleAddOption: () => void
  handleRemoveOption: (index: number) => void
  handleOptionChange: (index: number, field: "label" | "value" | "weight", val: string | number) => void
  handleNumberLabelChange: (score: number, field: "label" | "weight", val: string | number) => void
  handleSaveStructure: () => void
  handleNumberRangeChange: (field: "min" | "max", val: number) => void
}) {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="font-semibold">Format Type</Label>
        <div className="flex gap-4">
          <button
            onClick={() => setFormatType("boolean")}
            className={`flex-1 p-3 border rounded-lg text-center transition-all ${
              formatType === "boolean"
                ? "border-blue-500 bg-blue-50 dark:bg-blue-950 text-blue-900 dark:text-blue-100 font-semibold"
                : "border-muted hover:border-muted-foreground/30"
            }`}
          >
            <div className="font-semibold text-sm">Boolean</div>
            <div className="text-xs text-muted-foreground">Yes/No, Like/Dislike, etc.</div>
          </button>
          <button
            onClick={() => setFormatType("number")}
            className={`flex-1 p-3 border rounded-lg text-center transition-all ${
              formatType === "number"
                ? "border-blue-500 bg-blue-50 dark:bg-blue-950 text-blue-900 dark:text-blue-100 font-semibold"
                : "border-muted hover:border-muted-foreground/30"
            }`}
          >
            <div className="font-semibold text-sm">Number Range</div>
            <div className="text-xs text-muted-foreground">0-5, 1-10, etc.</div>
          </button>
        </div>
      </div>

      {formatType === "boolean" && (
        <div className="space-y-3">
          <Label className="font-semibold">Configure Options</Label>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {booleanOptions.map((option, idx) => (
              <div key={idx} className="flex gap-2 items-end">
                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground">Label</Label>
                  <Input
                    placeholder="e.g., Like"
                    value={option.label}
                    onChange={(e) => handleOptionChange(idx, "label", e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground">Value</Label>
                  <Input
                    placeholder="e.g., like"
                    value={option.value}
                    onChange={(e) => handleOptionChange(idx, "value", e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div className="w-20">
                  <Label className="text-xs text-muted-foreground">Weight</Label>
                  <Input
                    type="number"
                    value={option.weight}
                    onChange={(e) => handleOptionChange(idx, "weight", Number.parseFloat(e.target.value))}
                    className="mt-1"
                  />
                </div>
                {booleanOptions.length > 1 && (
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
            ))}
          </div>
          <Button variant="outline" onClick={handleAddOption} className="w-full bg-transparent">
            <Plus className="h-4 w-4 mr-2" />
            Add Option
          </Button>
        </div>
      )}

      {formatType === "number" && (
        <div className="space-y-3">
          <div>
            <Label className="font-semibold">Range</Label>
            <div className="flex gap-2 mt-2">
              <div className="flex-1">
                <Label className="text-xs text-muted-foreground">Min</Label>
                <Input
                  type="number"
                  value={numberRange.min}
                  onChange={(e) => handleNumberRangeChange("min", Number.parseInt(e.target.value))}
                  className="mt-1"
                />
              </div>
              <div className="flex-1">
                <Label className="text-xs text-muted-foreground">Max</Label>
                <Input
                  type="number"
                  value={numberRange.max}
                  onChange={(e) => handleNumberRangeChange("max", Number.parseInt(e.target.value))}
                  className="mt-1"
                />
              </div>
            </div>
          </div>

          <div>
            <Label className="font-semibold">Labels & Weights</Label>
            <div className="space-y-2 max-h-64 overflow-y-auto mt-2">
              {Object.entries(numberLabels).map(([score, data]) => (
                <div key={score} className="flex gap-2 items-end">
                  <div className="w-16">
                    <Label className="text-xs text-muted-foreground">Score</Label>
                    <Input value={score} disabled className="mt-1" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-xs text-muted-foreground">Label</Label>
                    <Input
                      placeholder="e.g., Excellent"
                      value={data.label}
                      onChange={(e) => handleNumberLabelChange(Number.parseInt(score), "label", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div className="w-24">
                    <Label className="text-xs text-muted-foreground">Weight</Label>
                    <Input
                      type="number"
                      value={data.weight}
                      onChange={(e) =>
                        handleNumberLabelChange(Number.parseInt(score), "weight", Number.parseFloat(e.target.value))
                      }
                      className="mt-1"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <Button onClick={handleSaveStructure} className="w-full">
        Save Criticism Format
      </Button>
    </div>
  )
}
