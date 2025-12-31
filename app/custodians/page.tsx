"use client"

import DashboardLayout from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Plus, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Custodian {
  id: string
  rating: number
  proposalsActivity: number
  questionsActivity: number
  createdAt: string
}

const mockCustodians: Custodian[] = Array.from({ length: 30 }, (_, i) => ({
  id: `C${String(i + 1).padStart(3, "0")}`,
  rating: Number.parseFloat((Math.random() * 2 + 3).toFixed(1)),
  proposalsActivity: Math.floor(Math.random() * 50) + 1,
  questionsActivity: Math.floor(Math.random() * 200) + 50,
  createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
}))

export default function CustodiansPage() {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState(1)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    domainActivity: [] as string[],
    rating: "",
  })

  const domains = ["Philosophy", "Mathematics", "Physics"]
  const itemsPerPage = 10

  const totalPages = Math.ceil(mockCustodians.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentCustodians = mockCustodians.slice(startIndex, endIndex)

  const handleAddCustodian = () => {
    console.log("Add custodian:", formData)
    setShowAddDialog(false)
    setFormData({ email: "", domainActivity: [], rating: "" })
  }

  const toggleDomain = (domain: string) => {
    setFormData((prev) => ({
      ...prev,
      domainActivity: prev.domainActivity.includes(domain)
        ? prev.domainActivity.filter((d) => d !== domain)
        : [...prev.domainActivity, domain],
    }))
  }

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Custodians</h1>
          <p className="text-sm text-muted-foreground mt-1">Total Custodians: {mockCustodians.length}</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Custodian
        </Button>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr className="text-left">
                <th className="px-6 py-4 text-sm font-medium text-muted-foreground">Custodian ID</th>
                <th className="px-6 py-4 text-sm font-medium text-muted-foreground">Rating</th>
                <th className="px-6 py-4 text-sm font-medium text-muted-foreground">Proposals Activity</th>
                <th className="px-6 py-4 text-sm font-medium text-muted-foreground">Questions Activity</th>
                <th className="px-6 py-4 text-sm font-medium text-muted-foreground">Created At</th>
              </tr>
            </thead>
            <tbody>
              {currentCustodians.map((custodian) => (
                <tr
                  key={custodian.id}
                  className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium">
                    <button
                      onClick={() => router.push(`/custodians/${custodian.id}`)}
                      className="text-primary hover:underline hover:text-primary/80 transition-colors"
                    >
                      {custodian.id}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm">{custodian.rating.toFixed(1)}</td>
                  <td className="px-6 py-4 text-sm">{custodian.proposalsActivity}</td>
                  <td className="px-6 py-4 text-sm">{custodian.questionsActivity}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(custodian.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, mockCustodians.length)} of {mockCustodians.length}{" "}
            custodians
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className="w-9"
                >
                  {page}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Custodian</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="email" className="font-semibold">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="custodian@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <Label className="font-semibold">Domain Activity</Label>
              <div className="space-y-2 mt-2">
                {domains.map((domain) => (
                  <div key={domain} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id={domain}
                      checked={formData.domainActivity.includes(domain)}
                      onChange={() => toggleDomain(domain)}
                      className="rounded"
                    />
                    <Label htmlFor={domain} className="font-normal cursor-pointer">
                      {domain}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="rating" className="font-semibold">
                Rating
              </Label>
              <Input
                id="rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                placeholder="0.0"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                className="mt-1"
              />
            </div>

            <div className="flex gap-3 justify-end pt-4">
              <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddCustodian}>Submit</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  )
}
