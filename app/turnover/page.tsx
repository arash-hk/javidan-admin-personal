import { Card, CardContent } from "@/components/ui/card"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Clock } from "lucide-react"

export default function TurnoverPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Turnover</h1>
          <p className="text-muted-foreground">Track turnover metrics and trends</p>
        </div>

        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <Clock className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Coming in Next Version</h3>
            <p className="text-muted-foreground text-center max-w-md">
              Turnover analytics and metrics will be available in the next version of the dashboard.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
