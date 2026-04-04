import { useRef, type ChangeEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button, toast } from "@daymark/ui";
import { storageApi } from "@/lib/api/storage.api";

function downloadDatabase(bytes: number[]) {
    const blob = new Blob([new Uint8Array(bytes)], { type: "application/x-sqlite3" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

    link.href = url;
    link.download = `daymark-backup-${timestamp}.sqlite`;
    link.click();

    URL.revokeObjectURL(url);
}

export default function SettingsPage() {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const queryClient = useQueryClient();

    const exportMutation = useMutation({
        mutationFn: storageApi.exportData,
        onSuccess: (bytes) => {
            downloadDatabase(bytes);
            toast.success("Backup exported successfully.");
        },
    });

    const importMutation = useMutation({
        mutationFn: storageApi.importData,
        onSuccess: async () => {
            await queryClient.invalidateQueries();
            toast.success("Backup imported successfully.");
        },
    });

    const isBusy = exportMutation.isPending || importMutation.isPending;

    const subtitle = "Your data stays on this device unless you export it.";

    async function handleImportFile(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];
        event.target.value = "";

        if (!file) return;

        const confirmed = window.confirm(
            "Importing will replace your current local data. Do you want to continue?"
        );

        if (!confirmed) return;

        const bytes = Array.from(new Uint8Array(await file.arrayBuffer()));
        await importMutation.mutateAsync(bytes);
    }

    return (
        <div className="space-y-6 max-w-3xl">
            <section className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                    Settings
                </h1>
                <p className="text-foreground-muted">
                    {subtitle}
                </p>
            </section>

            <section className="rounded-2xl border border-white/5 bg-surface/30 backdrop-blur-xl p-6 md:p-8 space-y-6">
                <div className="space-y-2">
                    <h2 className="text-xl font-semibold text-foreground">Data backup</h2>
                    <p className="text-sm text-foreground-muted">
                        Export your local SQLite database or restore a backup later. This is the simplest trust-building feature for an open-source desktop app.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                        variant="primary"
                        onPress={() => exportMutation.mutate()}
                        isDisabled={isBusy}
                    >
                        {exportMutation.isPending ? "Exporting..." : "Export backup"}
                    </Button>

                    <Button
                        variant="secondary"
                        onPress={() => fileInputRef.current?.click()}
                        isDisabled={isBusy}
                    >
                        {importMutation.isPending ? "Importing..." : "Import backup"}
                    </Button>
                </div>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".sqlite,application/x-sqlite3"
                    className="hidden"
                    onChange={(event) => {
                        handleImportFile(event).catch((error) => {
                            console.error(error);
                            toast.error("Import failed. Please check that the file is a valid Daymark backup.");
                        });
                    }}
                />

                <div className="rounded-xl border border-white/5 bg-black/10 p-4 text-sm text-foreground-muted space-y-2">
                    <p>Backup format: SQLite database file</p>
                    <p>Storage: local-only on this device</p>
                    <p>Suggested use: keep a backup before major upgrades or experiments</p>
                </div>
            </section>

            <section className="rounded-2xl border border-white/5 bg-surface/20 p-6">
                <h2 className="text-lg font-semibold text-foreground mb-2">Phase 1 focus</h2>
                <ul className="space-y-2 text-sm text-foreground-muted">
                    <li>Reliable local tasks</li>
                    <li>Consistency dashboard</li>
                    <li>Backup and restore</li>
                    <li>Simple open-source onboarding</li>
                </ul>
            </section>
        </div>
    );
}
