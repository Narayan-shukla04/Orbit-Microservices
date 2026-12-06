import { Link } from "react-router-dom";

export default function AuthLayout({
  title,
  subtitle,
  activeTab,
  error,
  children,
}) {
  return (
    <div className="min-h-screen bg-surface text-on-surface font-sans antialiased flex flex-col justify-between">
      <header className="w-full max-w-6xl mx-auto px-6 h-16 flex items-center justify-between border-b border-outline-variant">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-on-surface">Orbit</span>
        </Link>
        <Link to="/" className="text-sm text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-1">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>Home</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[420px] bg-white border border-outline-variant rounded-xl p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-on-surface tracking-tight">
              {title}
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              {subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 p-1 bg-surface-container rounded-lg mb-6 border border-outline-variant">
            <Link
              to="/login"
              className={`py-1.5 text-center text-xs font-semibold rounded-md transition-colors ${
                activeTab === "login"
                  ? "bg-white text-on-surface shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className={`py-1.5 text-center text-xs font-semibold rounded-md transition-colors ${
                activeTab === "register"
                  ? "bg-white text-on-surface shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Create Account
            </Link>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
              <span className="material-symbols-outlined text-[16px] text-red-600 shrink-0 mt-0.5">error</span>
              <div className="flex-1">
                <span>{error}</span>
              </div>
            </div>
          )}

          {children}

          <div className="relative my-5 flex items-center">
            <div className="flex-1 h-px bg-outline-variant" />
            <span className="px-3 text-[11px] text-on-surface-variant uppercase">or</span>
            <div className="flex-1 h-px bg-outline-variant" />
          </div>

          <a
            href={`${import.meta.env.VITE_API_URL || "/api"}/auth/google`}
            className="w-full py-2 px-3 rounded bg-white border border-outline-variant text-on-surface font-medium text-xs hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
              <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
            </svg>
            <span>Continue with Google</span>
          </a>
        </div>
      </main>

      <footer className="w-full text-center py-6 text-xs text-on-surface-variant border-t border-outline-variant">
        Orbit · Open Community Communication
      </footer>
    </div>
  );
}
