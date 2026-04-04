use std::{fs, path::{Path, PathBuf}};

use chrono::{NaiveDate, Utc};
use rusqlite::{params, Connection, OptionalExtension};
use uuid::Uuid;

use crate::models::{CreateTaskInput, HeatmapData, Task, TaskStatus, UpdateTaskInput};

const SCHEMA_VERSION: i64 = 1;

fn now_iso() -> String {
    Utc::now().to_rfc3339()
}

fn ensure_parent_dir(db_path: &Path) -> Result<(), String> {
    if let Some(parent) = db_path.parent() {
        fs::create_dir_all(parent).map_err(|error| error.to_string())?;
    }
    Ok(())
}

fn open_connection(db_path: &Path) -> Result<Connection, String> {
    ensure_parent_dir(db_path)?;
    let connection = Connection::open(db_path).map_err(|error| error.to_string())?;
    initialize_schema(&connection)?;
    Ok(connection)
}

fn initialize_schema(connection: &Connection) -> Result<(), String> {
    connection
        .execute_batch(
            r#"
            PRAGMA foreign_keys = ON;

            CREATE TABLE IF NOT EXISTS app_meta (
                key TEXT PRIMARY KEY NOT NULL,
                value TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS tasks (
                id TEXT PRIMARY KEY NOT NULL,
                user_id TEXT NOT NULL DEFAULT 'local',
                title TEXT NOT NULL,
                date TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'pending',
                is_deleted INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );

            CREATE INDEX IF NOT EXISTS idx_tasks_date ON tasks(date);
            CREATE INDEX IF NOT EXISTS idx_tasks_deleted ON tasks(is_deleted);
            "#,
        )
        .map_err(|error| error.to_string())
        .and_then(|_| {
            connection
                .execute(
                    r#"
                    INSERT INTO app_meta (key, value)
                    VALUES ('schema_version', ?1)
                    ON CONFLICT(key) DO UPDATE SET value = excluded.value
                    "#,
                    params![SCHEMA_VERSION.to_string()],
                )
                .map_err(|error| error.to_string())?;

            Ok(())
        })
}

fn db_copy_path(db_path: &Path) -> PathBuf {
    db_path.to_path_buf()
}

fn status_to_str(status: &TaskStatus) -> &'static str {
    match status {
        TaskStatus::Pending => "pending",
        TaskStatus::Completed => "completed",
    }
}

fn status_from_str(status: String) -> Result<TaskStatus, String> {
    match status.as_str() {
        "pending" => Ok(TaskStatus::Pending),
        "completed" => Ok(TaskStatus::Completed),
        other => Err(format!("Unsupported task status: {other}")),
    }
}

fn task_from_row(row: &rusqlite::Row<'_>) -> Result<Task, rusqlite::Error> {
    let status: String = row.get("status")?;
    let is_deleted: i64 = row.get("is_deleted")?;

    Ok(Task {
        id: row.get("id")?,
        title: row.get("title")?,
        date: row.get("date")?,
        user_id: row.get("user_id")?,
        status: status_from_str(status).map_err(|error| rusqlite::Error::FromSqlConversionFailure(
            0,
            rusqlite::types::Type::Text,
            Box::new(std::io::Error::new(std::io::ErrorKind::InvalidData, error)),
        ))?,
        is_deleted: is_deleted != 0,
    })
}

fn load_task(connection: &Connection, id: &str) -> Result<Task, String> {
    connection
        .query_row(
            r#"
            SELECT id, user_id, title, date, status, is_deleted
            FROM tasks
            WHERE id = ?1
            "#,
            [id],
            task_from_row,
        )
        .optional()
        .map_err(|error| error.to_string())?
        .ok_or_else(|| format!("Task with id '{id}' was not found."))
}

pub fn init_database(db_path: &Path) -> Result<(), String> {
    let connection = open_connection(db_path)?;
    drop(connection);
    Ok(())
}

pub fn create_task(db_path: &Path, input: CreateTaskInput) -> Result<Task, String> {
    if input.title.trim().is_empty() {
        return Err("Task title cannot be empty.".into());
    }

    NaiveDate::parse_from_str(&input.date, "%Y-%m-%d")
        .map_err(|_| "Task date must use the yyyy-mm-dd format.".to_string())?;

    let connection = open_connection(db_path)?;
    let task = Task {
        id: Uuid::new_v4().to_string(),
        title: input.title.trim().to_string(),
        date: input.date,
        user_id: input.user_id.unwrap_or_else(|| "local".to_string()),
        status: TaskStatus::Pending,
        is_deleted: false,
    };
    let timestamp = now_iso();

    connection
        .execute(
            r#"
            INSERT INTO tasks (id, user_id, title, date, status, is_deleted, created_at, updated_at)
            VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
            "#,
            params![
                task.id,
                task.user_id,
                task.title,
                task.date,
                status_to_str(&task.status),
                0,
                timestamp,
                timestamp,
            ],
        )
        .map_err(|error| error.to_string())?;

    Ok(task)
}

pub fn list_tasks(db_path: &Path) -> Result<Vec<Task>, String> {
    let connection = open_connection(db_path)?;
    let mut statement = connection
        .prepare(
            r#"
            SELECT id, user_id, title, date, status, is_deleted
            FROM tasks
            WHERE is_deleted = 0
            ORDER BY date ASC, title ASC, id ASC
            "#,
        )
        .map_err(|error| error.to_string())?;

    let tasks = statement
        .query_map([], task_from_row)
        .map_err(|error| error.to_string())?
        .collect::<Result<Vec<_>, _>>()
        .map_err(|error| error.to_string())?;

    Ok(tasks)
}

pub fn update_task(db_path: &Path, id: &str, updates: UpdateTaskInput) -> Result<Task, String> {
    let connection = open_connection(db_path)?;
    let existing = load_task(&connection, id)?;

    let next_title = updates
        .title
        .map(|title| title.trim().to_string())
        .filter(|title| !title.is_empty())
        .unwrap_or(existing.title);
    let next_status = updates.status.unwrap_or(existing.status);
    let next_is_deleted = updates.is_deleted.unwrap_or(existing.is_deleted);
    let timestamp = now_iso();

    connection
        .execute(
            r#"
            UPDATE tasks
            SET title = ?1,
                status = ?2,
                is_deleted = ?3,
                updated_at = ?4
            WHERE id = ?5
            "#,
            params![
                next_title,
                status_to_str(&next_status),
                if next_is_deleted { 1 } else { 0 },
                timestamp,
                id
            ],
        )
        .map_err(|error| error.to_string())?;

    Ok(Task {
        id: existing.id,
        title: next_title,
        date: existing.date,
        user_id: existing.user_id,
        status: next_status,
        is_deleted: next_is_deleted,
    })
}

pub fn delete_task(db_path: &Path, id: &str) -> Result<(), String> {
    let connection = open_connection(db_path)?;
    let timestamp = now_iso();

    connection
        .execute(
            r#"
            UPDATE tasks
            SET is_deleted = 1,
                updated_at = ?1
            WHERE id = ?2
            "#,
            params![timestamp, id],
        )
        .map_err(|error| error.to_string())?;

    Ok(())
}

pub fn get_consistency_data(db_path: &Path, year: i32) -> Result<Vec<HeatmapData>, String> {
    let connection = open_connection(db_path)?;
    let start = NaiveDate::from_ymd_opt(year, 1, 1).ok_or_else(|| "Invalid year.".to_string())?;
    let next_year = NaiveDate::from_ymd_opt(year + 1, 1, 1).ok_or_else(|| "Invalid year.".to_string())?;

    let mut statement = connection
        .prepare(
            r#"
            SELECT date, status
            FROM tasks
            WHERE is_deleted = 0
              AND date >= ?1
              AND date < ?2
            "#,
        )
        .map_err(|error| error.to_string())?;

    let rows = statement
        .query_map(params![start.to_string(), next_year.to_string()], |row| {
            Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?))
        })
        .map_err(|error| error.to_string())?;

    let mut by_date = std::collections::HashMap::<String, (u32, u32)>::new();

    for row in rows {
        let (date, status) = row.map_err(|error| error.to_string())?;
        let entry = by_date.entry(date).or_insert((0, 0));
        entry.0 += 1;
        if status == "completed" {
            entry.1 += 1;
        }
    }

    let mut result = Vec::new();
    let mut day = start;

    while day < next_year {
        let key = day.to_string();
        let (total, completed) = by_date.get(&key).copied().unwrap_or((0, 0));
        let level = if total == 0 {
            0
        } else {
            let ratio = completed as f32 / total as f32;
            if ratio == 0.0 {
                0
            } else if ratio <= 0.25 {
                1
            } else if ratio <= 0.50 {
                2
            } else if ratio <= 0.75 {
                3
            } else {
                4
            }
        };

        result.push(HeatmapData {
            date: key,
            count: completed,
            total,
            level,
        });

        day = day.succ_opt().ok_or_else(|| "Could not advance date.".to_string())?;
    }

    Ok(result)
}

pub fn export_database(db_path: &Path) -> Result<Vec<u8>, String> {
    let connection = open_connection(db_path)?;
    drop(connection);

    fs::read(db_copy_path(db_path)).map_err(|error| error.to_string())
}

pub fn import_database(db_path: &Path, bytes: &[u8]) -> Result<(), String> {
    ensure_parent_dir(db_path)?;
    fs::write(db_copy_path(db_path), bytes).map_err(|error| error.to_string())
}
