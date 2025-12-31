"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Trash2, User, Eye, EyeOff, ChevronDown, ChevronUp } from "lucide-react"

type Admin = {
  id: string
  username: string
  password: string
  createdAt: Date
}

export default function ManagePage() {
  const [admins, setAdmins] = useState<Admin[]>([
    {
      id: "1",
      username: "admin",
      password: "admin123",
      createdAt: new Date("2024-01-15"),
    },
    {
      id: "2",
      username: "john.doe",
      password: "pass456",
      createdAt: new Date("2024-02-20"),
    },
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedAdmin, setSelectedAdmin] = useState<Admin | null>(null)
  const [newAdmin, setNewAdmin] = useState({ username: "", password: "" })
  const [visiblePasswords, setVisiblePasswords] = useState<Set<string>>(new Set())
  const [isChangePasswordDialogOpen, setIsChangePasswordDialogOpen] = useState(false)
  const [isRootPasswordExpanded, setIsRootPasswordExpanded] = useState(false)
  const [rootPasswordForm, setRootPasswordForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  })

  const handleAddAdmin = () => {
    if (!newAdmin.username || !newAdmin.password) return

    const admin: Admin = {
      id: Date.now().toString(),
      username: newAdmin.username,
      password: newAdmin.password,
      createdAt: new Date(),
    }

    setAdmins([...admins, admin])
    setNewAdmin({ username: "", password: "" })
    setIsAddDialogOpen(false)
  }

  const handleDeleteAdmin = () => {
    if (!selectedAdmin) return
    setAdmins(admins.filter((admin) => admin.id !== selectedAdmin.id))
    setIsDeleteDialogOpen(false)
    setSelectedAdmin(null)
  }

  const handleChangeRootPassword = () => {
    if (!rootPasswordForm.username || !rootPasswordForm.password || !rootPasswordForm.confirmPassword) {
      return
    }

    if (rootPasswordForm.password !== rootPasswordForm.confirmPassword) {
      alert("Passwords do not match!")
      return
    }

    // Here you would make an API call to change the root password
    console.log("Root password changed for:", rootPasswordForm.username)

    setRootPasswordForm({ username: "", password: "", confirmPassword: "" })
    setIsChangePasswordDialogOpen(false)
  }

  const openDeleteDialog = (admin: Admin) => {
    setSelectedAdmin(admin)
    setIsDeleteDialogOpen(true)
  }

  const togglePasswordVisibility = (adminId: string) => {
    setVisiblePasswords((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(adminId)) {
        newSet.delete(adminId)
      } else {
        newSet.add(adminId)
      }
      return newSet
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Manage</h1>
          <p className="text-muted-foreground">Settings and configuration</p>
        </div>

        {/* Admin Management Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Admin Management</CardTitle>
                <CardDescription>Manage administrator accounts</CardDescription>
              </div>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Admin
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-6 rounded-lg border border-border bg-muted/50 p-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>
                  Total Admins: <span className="font-semibold text-foreground">{admins.length}</span>
                </span>
              </div>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Username</TableHead>
                    <TableHead>Password</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {admins.map((admin) => (
                    <TableRow key={admin.id}>
                      <TableCell className="font-medium">{admin.username}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm">
                            {visiblePasswords.has(admin.id) ? admin.password : "••••••••"}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => togglePasswordVisibility(admin.id)}
                          >
                            {visiblePasswords.has(admin.id) ? (
                              <EyeOff className="h-3 w-3" />
                            ) : (
                              <Eye className="h-3 w-3" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {admin.createdAt.toLocaleDateString()} {admin.createdAt.toLocaleTimeString()}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openDeleteDialog(admin)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Change Root Password Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Change Root Password</CardTitle>
                <CardDescription>Update the root administrator credentials</CardDescription>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsRootPasswordExpanded(!isRootPasswordExpanded)}>
                {isRootPasswordExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </Button>
            </div>
          </CardHeader>
          {isRootPasswordExpanded && (
            <CardContent>
              <div className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="root-username">Username</Label>
                  <Input
                    id="root-username"
                    placeholder="Enter username"
                    value={rootPasswordForm.username}
                    onChange={(e) => setRootPasswordForm({ ...rootPasswordForm, username: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="root-password">Password</Label>
                  <Input
                    id="root-password"
                    type="password"
                    placeholder="Enter new password"
                    value={rootPasswordForm.password}
                    onChange={(e) => setRootPasswordForm({ ...rootPasswordForm, password: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="root-confirm-password">Confirm Password</Label>
                  <Input
                    id="root-confirm-password"
                    type="password"
                    placeholder="Confirm new password"
                    value={rootPasswordForm.confirmPassword}
                    onChange={(e) => setRootPasswordForm({ ...rootPasswordForm, confirmPassword: e.target.value })}
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={() => setIsChangePasswordDialogOpen(true)}
                    disabled={
                      !rootPasswordForm.username ||
                      !rootPasswordForm.password ||
                      !rootPasswordForm.confirmPassword ||
                      rootPasswordForm.password !== rootPasswordForm.confirmPassword
                    }
                  >
                    Submit
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setRootPasswordForm({ username: "", password: "", confirmPassword: "" })}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      </div>

      {/* Add Admin Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Admin</DialogTitle>
            <DialogDescription>Create a new administrator account with username and password.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="Enter username"
                value={newAdmin.username}
                onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={newAdmin.password}
                onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddAdmin} disabled={!newAdmin.username || !newAdmin.password}>
              Add Admin
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Admin Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the admin account for{" "}
              <span className="font-semibold">{selectedAdmin?.username}</span>. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAdmin}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Change Root Password Confirmation Dialog */}
      <AlertDialog open={isChangePasswordDialogOpen} onOpenChange={setIsChangePasswordDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Password Change</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to change the root password for{" "}
              <span className="font-semibold">{rootPasswordForm.username}</span>? This action will update the root
              administrator credentials.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleChangeRootPassword}>Confirm Change</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  )
}
