"use client"

import { useRouter } from "next/navigation"
import DashboardLayout from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CriticismPage() {
  const router = useRouter()

  const handleBoxClick = (path: string) => {
    router.push(`/criticism-setting/${path}`)
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Proposals Criticism Section */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Proposals Criticism</h2>
          <div className="grid grid-cols-2 gap-4">
            <Card
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => handleBoxClick("proposals/public")}
            >
              <CardHeader>
                <CardTitle className="text-base">Public</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Public proposal criticism settings</p>
              </CardContent>
            </Card>
            <Card
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => handleBoxClick("proposals/custodian")}
            >
              <CardHeader>
                <CardTitle className="text-base">Custodian</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Custodian proposal criticism settings</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Questions Criticism Section */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Questions Criticism</h2>
          <div>
            <Card
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => handleBoxClick("questions/custodian")}
            >
              <CardHeader>
                <CardTitle className="text-base">Custodian</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Custodian question criticism settings</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
