import Database from "@tauri-apps/plugin-sql";
import { type Activity } from "../models/activity";

export class ActivityRepository {
    private db: Database | null = null;
    private readonly dbName = "daymark.db";

    /**
     * Initialize the database connection and run migrations.
     */
    async init(): Promise<void> {
        if (this.db) return;

        try {
            this.db = await Database.load(`sqlite:${this.dbName}`);
            await this.runMigrations();
        } catch (error) {
            console.error("Failed to initialize database:", error);
            throw error;
        }
    }

    /**
     * Run manual raw SQL migrations.
     */
    private async runMigrations(): Promise<void> {
        if (!this.db) throw new Error("Database not initialized");

        // Create table
        await this.db.execute(`
      CREATE TABLE IF NOT EXISTS activities (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL UNIQUE,
        count INTEGER NOT NULL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Create index
        await this.db.execute(`
      CREATE INDEX IF NOT EXISTS idx_activities_date ON activities(date);
    `);
    }

    /**
     * Save or update an activity log using raw SQL (UPSERT).
     */
    async save(date: string, count: number): Promise<void> {
        if (!this.db) await this.init();
        if (!this.db) throw new Error("Database not initialized");

        await this.db.execute(
            `
      INSERT INTO activities (date, count) 
      VALUES ($1, $2) 
      ON CONFLICT(date) DO UPDATE SET 
        count = excluded.count,
        updated_at = CURRENT_TIMESTAMP
      `,
            [date, count]
        );
    }

    /**
     * Find a specific activity by date.
     */
    async findByDate(date: string): Promise<Activity | null> {
        if (!this.db) await this.init();
        if (!this.db) throw new Error("Database not initialized");

        const result = await this.db.select<Activity[]>(
            "SELECT id, date, count FROM activities WHERE date = $1",
            [date]
        );

        return result[0] || null;
    }

    /**
     * Get all activity data for the heatmap.
     */
    async getHeatmapData(): Promise<Activity[]> {
        if (!this.db) await this.init();
        if (!this.db) throw new Error("Database not initialized");

        return await this.db.select<Activity[]>(
            "SELECT id, date, count FROM activities ORDER BY date ASC"
        );
    }
}

// Singleton instance
export const activityRepository = new ActivityRepository();
