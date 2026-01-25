import { Suspense, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from '../components/Sidebar'
import { MobileHeader } from '../components/MobileHeader'
import { MobileNav } from '../components/MobileNav'

export function MainLayout() {
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

    return (
        <div className="flex h-screen bg-background flex-col lg:flex-row">
            {/* Mobile Header - Visible only on small screens */}
            <MobileHeader onOpenNav={() => setIsMobileNavOpen(true)} />

            {/* Mobile Navigation Drawer */}
            <MobileNav isOpen={isMobileNavOpen} onOpenChange={setIsMobileNavOpen} />

            {/* Desktop Sidebar - Hidden on small screens */}
            <div className="hidden lg:flex h-full border-r border-border">
                <Sidebar />
            </div>

            {/* Main Content Area - Grows to fill available space */}
            <main className="flex-1 overflow-auto relative">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 max-w-5xl">
                    <Suspense
                        fallback={
                            <div className="absolute top-0 left-0 w-full h-1 bg-surface-raised">
                                <div className="h-full bg-primary animate-pulse w-1/3" />
                            </div>
                        }
                    >
                        <Outlet />
                    </Suspense>
                </div>
            </main>
        </div>
    )
}
