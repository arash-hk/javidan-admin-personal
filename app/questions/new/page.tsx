"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DashboardLayout } from "@/components/dashboard-layout"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

interface Domain {
  id: string
  label: string
}

export default function NewQuestionPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    domains: [] as string[],
    prize: "",
    answeringDays: "",
    answeringHours: "",
    criticismDays: "",
    criticismHours: "",
  })

  const domains: Domain[] = [
    { id: "philosophy", label: "Philosophy" },
    { id: "mathematics", label: "Mathematics" },
    { id: "physics", label: "Physics" },
  ]

  const handleDomainToggle = (domainId: string) => {
    setFormData((prev) => ({
      ...prev,
      domains: prev.domains.includes(domainId)
        ? prev.domains.filter((d) => d !== domainId)
        : [...prev.domains, domainId],
    }))
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleCancel = () => {
    setFormData({
      title: "",
      description: "",
      domains: [],
      prize: "",
      answeringDays: "",
      answeringHours: "",
      criticismDays: "",
      criticismHours: "",
    })
  }

  const isFormValid = formData.title && formData.description && formData.domains.length > 0 && formData.prize

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/questions">
            <Button variant="ghost" size="icon">
              <ChevronLeft className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Question Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <Input
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter question title"
                  className="w-full"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter question description"
                  className="w-full min-h-32 px-3 py-2 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                />
              </div>

              {/* Domains */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Domain (Select one or more)</label>
                <div className="grid grid-cols-3 gap-3">
                  {domains.map((domain) => (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => handleDomainToggle(domain.id)}
                      className={`px-3 py-2 rounded-md border text-sm font-medium transition-colors ${
                        formData.domains.includes(domain.id)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-input hover:bg-muted"
                      }`}
                    >
                      {domain.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Prize */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Prize (USD)</label>
                <Input
                  name="prize"
                  type="number"
                  value={formData.prize}
                  onChange={handleInputChange}
                  placeholder="Enter prize amount"
                  min="0"
                  className="w-full"
                />
              </div>

              {/* Answering Time */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Answering Time</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-muted-foreground">Days</label>
                    <Input
                      name="answeringDays"
                      type="number"
                      value={formData.answeringDays}
                      onChange={handleInputChange}
                      placeholder="Days"
                      min="0"
                      max="365"
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-muted-foreground">Hours</label>
                    <Input
                      name="answeringHours"
                      type="number"
                      value={formData.answeringHours}
                      onChange={handleInputChange}
                      placeholder="Hours"
                      min="0"
                      max="23"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Criticism Time */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Criticism Time</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-muted-foreground">Days</label>
                    <Input
                      name="criticismDays"
                      type="number"
                      value={formData.criticismDays}
                      onChange={handleInputChange}
                      placeholder="Days"
                      min="0"
                      max="365"
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-muted-foreground">Hours</label>
                    <Input
                      name="criticismHours"
                      type="number"
                      value={formData.criticismHours}
                      onChange={handleInputChange}
                      placeholder="Hours"
                      min="0"
                      max="23"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 justify-end pt-4">
                <Button variant="outline" onClick={handleCancel} type="button">
                  Cancel
                </Button>
                <Button disabled={!isFormValid}>Submit</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
