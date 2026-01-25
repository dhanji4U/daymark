import { Button, Icons } from "@daymark/ui";

interface MobileHeaderProps {
    onOpenNav: () => void;
}

export const MobileHeader = ({ onOpenNav }: MobileHeaderProps) => {
    return (
        <header className="flex lg:hidden items-center justify-between p-4 border-b border-border bg-background sticky top-0 z-20">
            <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold font-display tracking-tight">Daymark</h1>
            </div>
            <Button variant="quiet" onPress={onOpenNav} aria-label="Open Navigation">
                <Icons.HamburgerMenuIcon className="w-6 h-6 text-foreground" />
            </Button>
        </header>
    );
};
