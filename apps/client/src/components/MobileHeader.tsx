import { Button, Icons } from "@daymark/ui";

interface MobileHeaderProps {
    onOpenNav: () => void;
}

export const MobileHeader = ({ onOpenNav }: MobileHeaderProps) => {
    return (
        <header className="flex lg:hidden items-center justify-between px-6 py-4 border-b border-white/5 bg-surface/30 backdrop-blur-xl sticky top-0 z-40 transition-all duration-300">
            <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-linear-to-br from-primary to-primary/50 flex items-center justify-center">
                    <img src="/assets/images/logo.png" alt="Daymark Logo" className="rounded-full w-full h-full" />
                </div>
                <h1 className="text-xl font-bold font-display tracking-tight text-white">Daymark</h1>
            </div>
            <Button variant="quiet" onPress={onOpenNav} aria-label="Open Navigation" className="p-2 -mr-2 text-foreground-muted hover:text-foreground hover:bg-white/5 rounded-lg transition-colors">
                <Icons.HamburgerMenuIcon className="w-6 h-6" />
            </Button>
        </header>
    );
};
