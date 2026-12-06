import { lazy, Suspense, useState } from "react"
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from "react-router-dom"
import { Provider, useSelector } from "react-redux"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { store } from "./store"
import { useAuthSession } from "./hooks/useAuth"

import ProtectedRoute from "./components/auth/ProtectedRoute"
import PublicRoute    from "./components/auth/PublicRoute"

import ServerRail     from "./components/layout/ServerRail"
import ChannelSidebar from "./components/layout/ChannelSidebar"
import TopNav         from "./components/layout/TopNav"
import InviteModal    from "./components/layout/InviteModal"

const ChatPage     = lazy(() => import("./pages/ChatPage"))
const VoicePage    = lazy(() => import("./pages/VoicePage"))
const SettingsPage = lazy(() => import("./pages/SettingsPage"))
const DMPane       = lazy(() => import("./components/layout/DMPane"))
const LandingPage  = lazy(() => import("./pages/LandingPage"))
const LoginPage    = lazy(() => import("./pages/LoginPage"))
const RegisterPage = lazy(() => import("./pages/RegisterPage"))
const PrivacyPage  = lazy(() => import("./pages/PrivacyPage"))
const TermsPage    = lazy(() => import("./pages/TermsPage"))

const RouteFallback = (
  <div className="min-h-screen w-full flex items-center justify-center bg-surface text-on-surface-variant text-xs font-mono">
    Loading...
  </div>
)

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

const PAGE = {
  channels: ChatPage,
  voice: VoicePage,
  settings: SettingsPage,
  dm: DMPane,
  "create-chamber": ChatPage,
}

function Shell() {
  const activeView = useSelector((s) => s.ui.activeView)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const Page = PAGE[activeView] ?? ChatPage
  const isDm = activeView === "dm"

  return (
    <div className="flex h-screen overflow-hidden bg-surface text-on-surface font-sans antialiased">
      {mobileNavOpen && (
        <div
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
        />
      )}
      <ServerRail mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      {!isDm && <ChannelSidebar mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />}
      <div className={`${isDm ? "pl-0 md:pl-[72px]" : "pl-0 md:pl-[332px]"} flex flex-col flex-1 min-w-0 overflow-hidden transition-all duration-150`}>
        <TopNav onMenuClick={() => setMobileNavOpen((v) => !v)} />
        <main className="mt-14 flex-1 flex overflow-hidden min-w-0">
          <Page />
        </main>
      </div>
      <InviteModal />
    </div>
  )
}

function RootLayout() {
  useAuthSession()
  return <Outlet />
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
      {
        path: "/login",
        element: (
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        ),
      },
      {
        path: "/register",
        element: (
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        ),
      },
      {
        path: "/app",
        element: (
          <ProtectedRoute>
            <Shell />
          </ProtectedRoute>
        ),
      },
      {
        path: "/privacy",
        element: <PrivacyPage />,
      },
      {
        path: "/terms",
        element: <TermsPage />,
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
])

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <Suspense fallback={RouteFallback}>
          <RouterProvider router={router} />
        </Suspense>
      </Provider>
    </QueryClientProvider>
  )
}