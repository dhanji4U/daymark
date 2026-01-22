import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { ProgressCircle } from '@daymark/ui'
import { Sidebar } from '../components/Sidebar'

export function MainLayout() {
    return (
        <div className="flex h-screen overflow-hidden bg-background">
            {/* Desktop Sidebar */}
            <div className="hidden lg:flex h-full">
                <Sidebar />
            </div>

            {/* Main Content Area - Grows to fill available space */}
            <main className="container mx-auto max-w-5xl py-4 px-4 lg:py-8 lg:px-6">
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
            {/* <footer className="w-full border-t border-border bg-surface">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 sm:py-6">
                        <p className="text-sm text-foreground-muted text-center sm:text-left">
                            © {new Date().getFullYear()} Daymark. Build daily habits.
                        </p>
                        <nav className="flex items-center gap-4 sm:gap-6"> */}
                            {/* Footer links */}
                        {/* </nav>
                    </div>
                </div>
            </footer> */}
        </div>
    )
}
