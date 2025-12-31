"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronDown, ChevronRight, Plus, Pencil, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import DashboardLayout from "@/components/dashboard-layout"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts"

type SubRule = {
  id: string
  name: string
  description: string
  weight: number
  isEditing: boolean
}

type Rule = {
  id: string
  name: string
  description: string
  isExpanded: boolean
  isEditing: boolean
  subRules: SubRule[]
}

const COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#06b6d4", "#6366f1", "#f97316"]

// Mock data for a criticism - in real app, fetch by ID
const mockCriticism = {
  id: "1",
  name: "Logical Consistency Framework",
  activityDomain: "philosophy",
  rules: [
    {
      id: "r1",
      name: "Argument Structure",
      description: "Evaluate the logical flow and structure of arguments",
      isExpanded: false,
      isEditing: false,
      subRules: [
        {
          id: "sr1",
          name: "Premise Validity",
          description: "Check if all premises are logically sound",
          weight: 8,
          isEditing: false,
        },
        {
          id: "sr2",
          name: "Conclusion Support",
          description: "Verify that conclusions follow from premises",
          weight: 9,
          isEditing: false,
        },
      ],
    },
    {
      id: "r2",
      name: "Evidence Quality",
      description: "Assess the quality and relevance of supporting evidence",
      isExpanded: false,
      isEditing: false,
      subRules: [
        {
          id: "sr3",
          name: "Source Credibility",
          description: "Evaluate the reliability of cited sources",
          weight: 7,
          isEditing: false,
        },
        {
          id: "sr4",
          name: "Data Relevance",
          description: "Check if evidence directly supports claims",
          weight: 6,
          isEditing: false,
        },
      ],
    },
  ],
}

export default function EditCriticismPage({ params }: { params: { id: string } }) {
  const { id } = params
  const router = useRouter()

  // Initialize with mock data - in real app, fetch by ID
  const [criticismName, setCriticismName] = useState(mockCriticism.name)
  const [activityDomain, setActivityDomain] = useState(mockCriticism.activityDomain)
  const [rules, setRules] = useState<Rule[]>(mockCriticism.rules)

  // Calculate total weight for pie chart
  const calculateTotalWeight = (rule: Rule) => {
    return rule.subRules.reduce((sum, subRule) => sum + subRule.weight, 0)
  }

  // Prepare data for pie chart
  const pieChartData = rules
    .map((rule) => ({
      name: rule.name || "Unnamed Rule",
      value: calculateTotalWeight(rule),
    }))
    .filter((item) => item.value > 0)

  const addRule = () => {
    const newRule: Rule = {
      id: Date.now().toString(),
      name: "",
      description: "",
      isExpanded: true,
      isEditing: true,
      subRules: [],
    }
    setRules([...rules, newRule])
  }

  const addSubRule = (ruleId: string) => {
    const newSubRule: SubRule = {
      id: Date.now().toString(),
      name: "",
      description: "",
      weight: 5,
      isEditing: true,
    }
    setRules(rules.map((rule) => (rule.id === ruleId ? { ...rule, subRules: [...rule.subRules, newSubRule] } : rule)))
  }

  const updateRule = (ruleId: string, field: keyof Rule, value: any) => {
    setRules(rules.map((rule) => (rule.id === ruleId ? { ...rule, [field]: value } : rule)))
  }

  const updateSubRule = (ruleId: string, subRuleId: string, field: keyof SubRule, value: any) => {
    setRules(
      rules.map((rule) =>
        rule.id === ruleId
          ? {
              ...rule,
              subRules: rule.subRules.map((subRule) =>
                subRule.id === subRuleId ? { ...subRule, [field]: value } : subRule,
              ),
            }
          : rule,
      ),
    )
  }

  const deleteRule = (ruleId: string) => {
    setRules(rules.filter((rule) => rule.id !== ruleId))
  }

  const deleteSubRule = (ruleId: string, subRuleId: string) => {
    setRules(
      rules.map((rule) =>
        rule.id === ruleId ? { ...rule, subRules: rule.subRules.filter((subRule) => subRule.id !== subRuleId) } : rule,
      ),
    )
  }

  const saveRule = (ruleId: string) => {
    updateRule(ruleId, "isEditing", false)
  }

  const saveSubRule = (ruleId: string, subRuleId: string) => {
    updateSubRule(ruleId, subRuleId, "isEditing", false)
  }

  const cancelRule = (ruleId: string) => {
    const rule = rules.find((r) => r.id === ruleId)
    if (rule && !rule.name) {
      deleteRule(ruleId)
    } else {
      updateRule(ruleId, "isEditing", false)
    }
  }

  const cancelSubRule = (ruleId: string, subRuleId: string) => {
    const rule = rules.find((r) => r.id === ruleId)
    const subRule = rule?.subRules.find((sr) => sr.id === subRuleId)
    if (subRule && !subRule.name) {
      deleteSubRule(ruleId, subRuleId)
    } else {
      updateSubRule(ruleId, subRuleId, "isEditing", false)
    }
  }

  const handleSave = () => {
    console.log("Pannel Saving criticism:", {
      id,
      name: criticismName,
      activityDomain,
      rules,
    })
    // Handle save logic here
    router.push("/criticism-structure")
  }

  const handleCancel = () => {
    router.push("/criticism-structure")
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* General Form Details */}
        <Card>
          <CardHeader>
            <CardTitle>General Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="criticism-name">Criticism Name</Label>
              <Input
                id="criticism-name"
                value={criticismName}
                onChange={(e) => setCriticismName(e.target.value)}
                placeholder="Enter criticism name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="activity-domain">Activity Domain</Label>
              <Select value={activityDomain} onValueChange={setActivityDomain}>
                <SelectTrigger id="activity-domain">
                  <SelectValue placeholder="Select activity domain" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="philosophy">Philosophy</SelectItem>
                  <SelectItem value="mathematics">Mathematics</SelectItem>
                  <SelectItem value="physics">Physics</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Hierarchical Structure */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Rules Structure</CardTitle>
            <Button onClick={addRule} size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Rule
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {rules.map((rule, ruleIndex) => (
                <div key={rule.id} className="border border-border rounded-lg">
                  {/* Rule Header */}
                  <div className="flex items-start gap-2 p-3 bg-muted/30">
                    <button
                      onClick={() => updateRule(rule.id, "isExpanded", !rule.isExpanded)}
                      className="mt-1 hover:bg-muted rounded p-0.5"
                    >
                      {rule.isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </button>

                    <div className="flex-1 space-y-2">
                      {rule.isEditing ? (
                        <>
                          <Input
                            placeholder="Rule name"
                            value={rule.name}
                            onChange={(e) => updateRule(rule.id, "name", e.target.value)}
                            className="font-semibold"
                          />
                          <Textarea
                            placeholder="Rule description"
                            value={rule.description}
                            onChange={(e) => updateRule(rule.id, "description", e.target.value)}
                            rows={2}
                          />
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => saveRule(rule.id)}>
                              Save
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => cancelRule(rule.id)}>
                              Cancel
                            </Button>
                          </div>
                        </>
                      ) : (
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono text-muted-foreground">R{ruleIndex + 1}</span>
                              <span className="font-semibold">{rule.name || "Unnamed Rule"}</span>
                            </div>
                            {rule.description && (
                              <p className="text-sm text-muted-foreground mt-1">{rule.description}</p>
                            )}
                            <p className="text-xs text-muted-foreground mt-1">
                              Total Weight: {calculateTotalWeight(rule)}
                            </p>
                          </div>
                          <div className="flex gap-1">
                            <button
                              onClick={() => updateRule(rule.id, "isEditing", true)}
                              className="hover:bg-muted rounded p-1"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => deleteRule(rule.id)}
                              className="hover:bg-destructive/10 text-destructive rounded p-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sub Rules */}
                  {rule.isExpanded && (
                    <div className="p-3 pl-9 space-y-2">
                      {rule.subRules.map((subRule, subRuleIndex) => (
                        <div key={subRule.id} className="border border-border rounded-lg p-3 bg-card">
                          {subRule.isEditing ? (
                            <div className="space-y-2">
                              <Input
                                placeholder="Sub-rule name"
                                value={subRule.name}
                                onChange={(e) => updateSubRule(rule.id, subRule.id, "name", e.target.value)}
                              />
                              <Textarea
                                placeholder="Sub-rule description"
                                value={subRule.description}
                                onChange={(e) => updateSubRule(rule.id, subRule.id, "description", e.target.value)}
                                rows={2}
                              />
                              <div className="space-y-1">
                                <Label>Weight (1-10)</Label>
                                <Input
                                  type="number"
                                  min="1"
                                  max="10"
                                  value={subRule.weight}
                                  onChange={(e) =>
                                    updateSubRule(rule.id, subRule.id, "weight", Number.parseInt(e.target.value) || 1)
                                  }
                                />
                              </div>
                              <div className="flex gap-2">
                                <Button size="sm" onClick={() => saveSubRule(rule.id, subRule.id)}>
                                  Save
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => cancelSubRule(rule.id, subRule.id)}>
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-start justify-between">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-mono text-muted-foreground">SR{subRuleIndex + 1}</span>
                                  <span className="font-medium">{subRule.name || "Unnamed Sub-rule"}</span>
                                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                                    Weight: {subRule.weight}
                                  </span>
                                </div>
                                {subRule.description && (
                                  <p className="text-sm text-muted-foreground mt-1">{subRule.description}</p>
                                )}
                              </div>
                              <div className="flex gap-1">
                                <button
                                  onClick={() => updateSubRule(rule.id, subRule.id, "isEditing", true)}
                                  className="hover:bg-muted rounded p-1"
                                >
                                  <Pencil className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => deleteSubRule(rule.id, subRule.id)}
                                  className="hover:bg-destructive/10 text-destructive rounded p-1"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                      <Button variant="outline" size="sm" onClick={() => addSubRule(rule.id)} className="w-full">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Sub-rule
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        {pieChartData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Weight Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Actions */}
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!criticismName || !activityDomain || rules.length === 0}>
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
