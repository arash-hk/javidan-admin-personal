"use client"
import {
  LayoutDashboard,
  HelpCircle,
  Database,
  FileText,
  Settings,
  LogOut,
  MessageSquare,
  User,
  ChevronDown,
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState, useEffect } from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "User",
    icon: User,
    subItems: [
      {
        title: "Users",
        url: "/users",
      },
      {
        title: "Custodians",
        url: "/custodians",
      },
    ],
  },
  {
    title: "Proposals",
    url: "/proposals",
    icon: FileText,
  },
  {
    title: "Questions",
    icon: HelpCircle,
    subItems: [
      {
        title: "All Questions",
        url: "/questions",
      },
      {
        title: "New Question",
        url: "/questions/new",
      },
    ],
  },
  {
    title: "Source",
    icon: Database,
    subItems: [
      {
        title: "Initial Source",
        url: "/source",
      },
      {
        title: "Source History",
        url: "/source/history",
      },
    ],
  },
  {
    title: "Criticism Setting",
    url: "/criticism-setting",
    icon: MessageSquare,
  },
  {
    title: "Manage",
    url: "/manage",
    icon: Settings,
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isQuestionsMenuOpen, setIsQuestionsMenuOpen] = useState(false)
  const [isSourceMenuOpen, setIsSourceMenuOpen] = useState(false)
  const [isCriticismMenuOpen, setIsCriticismMenuOpen] = useState(false)
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false)

  useEffect(() => {
    if (isUserMenuOpen) {
      router.prefetch("/users")
      router.prefetch("/custodians")
    }
  }, [isUserMenuOpen, router])

  useEffect(() => {
    if (isQuestionsMenuOpen) {
      router.prefetch("/questions")
      router.prefetch("/questions/new")
    }
  }, [isQuestionsMenuOpen, router])

  useEffect(() => {
    if (isSourceMenuOpen) {
      router.prefetch("/source")
      router.prefetch("/source/history")
    }
  }, [isSourceMenuOpen, router])

  useEffect(() => {
    if (isCriticismMenuOpen) {
      router.prefetch("/criticism-setting")
    }
  }, [isCriticismMenuOpen, router])

  const handleLogoutClick = () => {
    setIsLogoutDialogOpen(true)
  }

  const handleConfirmLogout = () => {
    sessionStorage.removeItem("isAuthenticated")
    sessionStorage.removeItem("userEmail")
    setIsLogoutDialogOpen(false)
    router.push("/login")
  }

  return (
    <>
      <Sidebar>
        <SidebarHeader className="border-b border-sidebar-border h-14 px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
              <span className="text-sm font-bold text-sidebar-primary-foreground">D</span>
            </div>
            <span className="text-lg font-semibold text-sidebar-foreground">Dashboard</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => {
                  if (item.subItems) {
                    const hasActiveChild = item.subItems.some(
                      (sub) => pathname === sub.url || pathname?.startsWith(sub.url + "/"),
                    )

                    let isOpen = false
                    let setIsOpen = () => {}

                    if (item.title === "User") {
                      isOpen = isUserMenuOpen
                      setIsOpen = setIsUserMenuOpen
                    } else if (item.title === "Questions") {
                      isOpen = isQuestionsMenuOpen
                      setIsOpen = setIsQuestionsMenuOpen
                    } else if (item.title === "Source") {
                      isOpen = isSourceMenuOpen
                      setIsOpen = setIsSourceMenuOpen
                    } else if (item.title === "Criticism Setting") {
                      isOpen = isCriticismMenuOpen
                      setIsOpen = setIsCriticismMenuOpen
                    }

                    return (
                      <div key={item.title}>
                        <SidebarMenuItem>
                          <SidebarMenuButton
                            isActive={hasActiveChild}
                            className="flex items-center justify-between"
                            onClick={() => setIsOpen(!isOpen)}
                          >
                            <div className="flex items-center gap-3">
                              <item.icon className="h-4 w-4" />
                              <span>{item.title}</span>
                            </div>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                            />
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                        {isOpen && (
                          <div className="ml-6 mt-1 space-y-1">
                            {item.subItems.map((subItem) => {
                              const isActive = pathname === subItem.url
                              return (
                                <SidebarMenuItem key={subItem.title}>
                                  <SidebarMenuButton asChild isActive={isActive}>
                                    <Link
                                      href={subItem.url}
                                      className="flex items-center gap-3 pl-4"
                                      prefetch={true}
                                      onMouseEnter={() => router.prefetch(subItem.url)}
                                    >
                                      <span>{subItem.title}</span>
                                    </Link>
                                  </SidebarMenuButton>
                                </SidebarMenuItem>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )
                  }

                  const isActive = pathname === item.url
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={isActive}>
                        <Link href={item.url} className="flex items-center gap-3" prefetch={true}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="border-t border-sidebar-border p-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3 rounded-lg px-2 py-1.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sidebar-accent">
                <span className="text-xs font-medium text-sidebar-accent-foreground">U</span>
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-sm font-medium text-sidebar-foreground">User</span>
                <span className="text-xs text-muted-foreground">user@example.com</span>
              </div>
            </div>
            <button
              onClick={handleLogoutClick}
              className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </SidebarFooter>
      </Sidebar>

      <AlertDialog open={isLogoutDialogOpen} onOpenChange={setIsLogoutDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Logout Confirmation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to logout? You will need to login again to access the dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmLogout} className="bg-destructive hover:bg-destructive/90">
              Logout
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
