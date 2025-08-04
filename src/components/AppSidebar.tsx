import { useState } from "react"
import { NavLink, useLocation } from "react-router-dom"
import {
  LayoutDashboard,
  Map,
  Users,
  Handshake,
  Vault,
  User,
  Zap,
  Trophy,
  Compass,
  Shield,
  ArrowLeftRight,
  Menu,
  X
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import myndhausLogo from "@/assets/myndhaus-logo.webp"

const mainNavItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Quests", url: "/quests", icon: Map },
  { title: "Guilds", url: "/guilds", icon: Users },
  { title: "Collaborations", url: "/collaborations", icon: Handshake },
  { title: "Treasury", url: "/treasury", icon: Vault },
]

const secondaryNavItems = [
  { title: "Profile", url: "/profile", icon: User },
  { title: "Toolkits", url: "/toolkits", icon: Zap },
  { title: "Leaderboard", url: "/leaderboard", icon: Trophy },
  { title: "Explore", url: "/explore", icon: Compass },
]

const zkNavItems = [
  { title: "ZK Credentials", url: "/zk-credentials", icon: Shield },
  { title: "Cross-Chain Bridge", url: "/bridge", icon: ArrowLeftRight },
]

export function AppSidebar() {
  const { state, toggleSidebar } = useSidebar()
  const location = useLocation()
  const currentPath = location.pathname
  const collapsed = state === "collapsed"

  const isActive = (path: string) => currentPath === path

  const getNavClasses = (path: string) => {
    const baseClasses = "w-full justify-start smooth-transition"
    if (isActive(path)) {
      return `${baseClasses} bg-primary text-primary-foreground shadow-glow`
    }
    return `${baseClasses} hover:bg-muted hover:text-foreground`
  }

  return (
    <Sidebar
      className="smooth-transition border-r border-border"
      collapsible="icon"
    >
      {/* Header with logo and toggle */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center space-x-3">
            <img 
              src={myndhausLogo} 
              alt="Myndhaus" 
              className="w-8 h-8 rounded-lg"
            />
            <span className="font-bold text-lg text-gradient-primary">
              Myndhaus
            </span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          className="h-8 w-8 p-0"
        >
          {collapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
        </Button>
      </div>

      <SidebarContent className="px-3 py-4">
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            Main
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      className={getNavClasses(item.url)}
                      title={collapsed ? item.title : undefined}
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      {!collapsed && <span className="ml-3">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Creator Tools */}
        <SidebarGroup className="mt-6">
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            Creator Tools
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {secondaryNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      className={getNavClasses(item.url)}
                      title={collapsed ? item.title : undefined}
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      {!collapsed && <span className="ml-3">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ZK Features */}
        <SidebarGroup className="mt-6">
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            <span className="text-zk-primary">Zero-Knowledge</span>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {zkNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url} 
                      className={`${getNavClasses(item.url)} border-l-2 ${
                        isActive(item.url) ? 'border-zk-primary' : 'border-transparent hover:border-zk-primary/50'
                      }`}
                      title={collapsed ? item.title : undefined}
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      {!collapsed && <span className="ml-3">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}