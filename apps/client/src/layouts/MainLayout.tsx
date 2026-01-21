import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { ProgressCircle } from '@daymark/ui'

export function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            {/* Header - Sticky on mobile, fixed position for consistent access */}
            <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/80 backdrop-blur-md">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex h-14 sm:h-16 items-center justify-between">
                        {/* Logo / Brand */}
                        <div className="flex items-center gap-2">
                            <span className="font-display text-lg sm:text-xl tracking-tight text-foreground">
                                Daymark
                            </span>
                        </div>

                        {/* Navigation - Can be expanded later */}
                        <nav className="hidden sm:flex items-center gap-6">
                            {/* Future nav items */}
                        </nav>

                        {/* Mobile menu button placeholder */}
                        <div className="flex sm:hidden items-center">
                            {/* Future hamburger menu */}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content Area - Grows to fill available space */}
            <main className="flex-1 w-full">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
                    <Suspense
                        fallback={
                            <div className="flex items-center justify-center min-h-[50vh]">
                                <ProgressCircle size={32} />
                            </div>
                        }
                    >
                        <Outlet />
                    </Suspense>
                </div>
            </main>

            {/* Footer - Always at bottom */}
            <footer className="w-full border-t border-border bg-surface">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 sm:py-6">
                        <p className="text-sm text-foreground-muted text-center sm:text-left">
                            © {new Date().getFullYear()} Daymark. Build daily habits.
                        </p>
                        <nav className="flex items-center gap-4 sm:gap-6">
                            {/* Future footer links */}
                        </nav>
                    </div>
                </div>
            </footer>
        </div>
    )
}
