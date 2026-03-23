import { ThemeProvider } from "@/components/theme-provider"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "@/pages/home-page"
import DetailsPage from "@/pages/details-page"
import SettingsPage from "@/pages/settings-page"

import { AIFloatingButton } from "@/components/ai-floating-button"
import { AIChatPanel } from "@/components/ai-chat-panel"

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-6">
          <SidebarTrigger />
          <div className="ml-2 flex items-center gap-2 font-semibold md:hidden">
            <span>EduTech Energy</span>
          </div>
        </header>
        <main className="flex-1 p-6 md:p-10 bg-background/50 relative">
          {children}
          <AIFloatingButton />
          <AIChatPanel />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/details" element={<DetailsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App