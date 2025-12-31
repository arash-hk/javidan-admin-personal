"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardLayout } from "@/components/dashboard-layout"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Users, ClipboardList, HelpCircle, Shield, TrendingUp, AlertCircle } from "lucide-react"

// Mock data for dashboard
const systemStats = {
  totalUsers: 45,
  activeUsers: 32,
  totalCustodians: 8,
  activeCustodians: 7,
  totalProposals: 127,
  activeProposals: 23,
  underCriticismProposals: 18,
  closedProposals: 86,
  totalQuestions: 94,
  activeQuestions: 15,
  underCriticismQuestions: 12,
  closedQuestions: 67,
}

const proposalTrendData = [
  { month: "Jan", active: 12, underCriticism: 8, closed: 5 },
  { month: "Feb", active: 15, underCriticism: 10, closed: 8 },
  { month: "Mar", active: 18, underCriticism: 12, closed: 15 },
  { month: "Apr", active: 22, underCriticism: 18, closed: 20 },
  { month: "May", active: 20, underCriticism: 16, closed: 32 },
  { month: "Jun", active: 23, underCriticism: 18, closed: 42 },
]

const questionTrendData = [
  { month: "Jan", active: 8, underCriticism: 5, closed: 3 },
  { month: "Feb", active: 10, underCriticism: 6, closed: 4 },
  { month: "Mar", active: 12, underCriticism: 8, closed: 8 },
  { month: "Apr", active: 14, underCriticism: 10, closed: 12 },
  { month: "May", active: 13, underCriticism: 9, closed: 18 },
  { month: "Jun", active: 15, underCriticism: 12, closed: 25 },
]

const critismActivity = [
  { name: "Public Criticism", value: 45, percentage: 35 },
  { name: "Custodian Criticism", value: 84, percentage: 65 },
]

const colors = ["hsl(var(--chart-1))", "hsl(var(--chart-2))"]

const recentActivities = [
  {
    type: "proposal_created",
    title: "New Proposal Created",
    description: "PROP-2045 submitted for review",
    time: "2 hours ago",
  },
  {
    type: "question_answered",
    title: "Answer Submitted",
    description: "Q87 received 3 new answers",
    time: "4 hours ago",
  },
  {
    type: "criticism_finished",
    title: "Criticism Round Ended",
    description: "PROP-2043 criticism phase completed",
    time: "6 hours ago",
  },
  {
    type: "question_closed",
    title: "Question Closed",
    description: "Q82 has been closed with winner selected",
    time: "1 day ago",
  },
]

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Dashboard</h1>
          <p className="text-muted-foreground">System overview and analytics</p>
        </div>

        {/* Key Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">{systemStats.activeUsers} active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Custodians</CardTitle>
              <Shield className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalCustodians}</div>
              <p className="text-xs text-muted-foreground">{systemStats.activeCustodians} active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Proposals</CardTitle>
              <ClipboardList className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalProposals}</div>
              <p className="text-xs text-muted-foreground">{systemStats.activeProposals} active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Questions</CardTitle>
              <HelpCircle className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalQuestions}</div>
              <p className="text-xs text-muted-foreground">{systemStats.activeQuestions} active</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Proposals Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Proposal Trends</CardTitle>
              <CardDescription>Last 6 months activity</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={proposalTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="active" stroke="hsl(var(--chart-1))" name="Active" />
                  <Line type="monotone" dataKey="underCriticism" stroke="hsl(var(--chart-2))" name="Under Criticism" />
                  <Line type="monotone" dataKey="closed" stroke="hsl(var(--chart-3))" name="Closed" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Questions Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Question Trends</CardTitle>
              <CardDescription>Last 6 months activity</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={questionTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="active" stroke="hsl(var(--chart-1))" name="Active" />
                  <Line type="monotone" dataKey="underCriticism" stroke="hsl(var(--chart-2))" name="Under Criticism" />
                  <Line type="monotone" dataKey="closed" stroke="hsl(var(--chart-3))" name="Closed" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Status Overview */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Proposal Status */}
          <Card>
            <CardHeader>
              <CardTitle>Proposal Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Active</span>
                  <span className="text-sm font-bold text-green-500">{systemStats.activeProposals}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Under Criticism</span>
                  <span className="text-sm font-bold text-amber-500">{systemStats.underCriticismProposals}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Closed</span>
                  <span className="text-sm font-bold text-gray-500">{systemStats.closedProposals}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Question Status */}
          <Card>
            <CardHeader>
              <CardTitle>Question Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Active</span>
                  <span className="text-sm font-bold text-green-500">{systemStats.activeQuestions}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Under Criticism</span>
                  <span className="text-sm font-bold text-amber-500">{systemStats.underCriticismQuestions}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Closed</span>
                  <span className="text-sm font-bold text-gray-500">{systemStats.closedQuestions}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Criticism Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Criticism Distribution</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={critismActivity}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name} ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {critismActivity.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest system events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-4 pb-4 border-b last:border-b-0">
                  <div className="mt-1">
                    {activity.type === "proposal_created" && <ClipboardList className="h-5 w-5 text-green-500" />}
                    {activity.type === "question_answered" && <HelpCircle className="h-5 w-5 text-blue-500" />}
                    {activity.type === "criticism_finished" && <AlertCircle className="h-5 w-5 text-amber-500" />}
                    {activity.type === "question_closed" && <TrendingUp className="h-5 w-5 text-purple-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{activity.title}</p>
                    <p className="text-xs text-muted-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
