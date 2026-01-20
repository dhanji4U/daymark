import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { ScrollArea } from '@daymark/ui';

export function MainLayout() {
    return (
        <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
            <Sidebar />
            <ScrollArea className="flex-1">
                <main className="container mx-auto max-w-5xl py-8 px-6">
                    <Outlet />
                </main>
            </ScrollArea>
        </div>
    );
}