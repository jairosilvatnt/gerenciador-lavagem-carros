import { Outlet, useLocation } from 'react-router-dom'
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from '@/components/ui/sidebar'
import {
  LayoutDashboard,
  Calendar,
  Users,
  Briefcase,
  Settings,
  LogOut,
  CarFront,
} from 'lucide-react'
import { BottomNav } from './BottomNav'
import { TopHeader } from './TopHeader'
import { Toaster } from '@/components/ui/toaster'
import { MainProvider } from '@/stores/main'
import { Link } from 'react-router-dom'

export default function Layout() {
  const location = useLocation()

  // Helper to determine page title based on path
  const getPageTitle = (path: string) => {
    switch (path) {
      case '/':
        return 'Dashboard'
      case '/agendamentos':
        return 'Agendamentos'
      case '/clientes':
        return 'Clientes'
      case '/servicos':
        return 'Serviços'
      case '/configuracoes':
        return 'Configurações'
      default:
        return 'Lava Jato Pro'
    }
  }

  const menuItems = [
    { title: 'Dashboard', url: '/', icon: LayoutDashboard },
    { title: 'Agendamentos', url: '/agendamentos', icon: Calendar },
    { title: 'Clientes', url: '/clientes', icon: Users },
    { title: 'Serviços', url: '/servicos', icon: Briefcase },
    { title: 'Configurações', url: '/configuracoes', icon: Settings },
  ]

  return (
    <MainProvider>
      <SidebarProvider defaultOpen={true}>
        <div className="flex min-h-screen w-full bg-muted/20">
          {/* Desktop Sidebar */}
          <Sidebar className="hidden md:flex border-r">
            <SidebarHeader className="h-16 flex items-center px-6 border-b">
              <div className="flex items-center gap-2 font-bold text-xl text-primary">
                <CarFront className="h-6 w-6" />
                <span>Lava Jato Pro</span>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Menu Principal</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {menuItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          asChild
                          isActive={location.pathname === item.url}
                        >
                          <Link to={item.url}>
                            <item.icon />
                            <span>{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="border-t p-4">
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <LogOut className="h-4 w-4" />
                    <span>Sair</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </Sidebar>

          {/* Main Content */}
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <TopHeader title={getPageTitle(location.pathname)} />
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-24 md:pb-8">
              <Outlet />
            </main>
          </div>

          {/* Mobile Bottom Navigation */}
          <BottomNav />
          <Toaster />
        </div>
      </SidebarProvider>
    </MainProvider>
  )
}
