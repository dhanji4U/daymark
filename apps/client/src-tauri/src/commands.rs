use tauri::State;

use crate::{
    app_state::AppState,
    models::{ApiResponse, CreateTaskInput, Task, TaskListData, UpdateTaskInput},
    storage,
};

#[tauri::command]
pub fn create_task(
    state: State<'_, AppState>,
    input: CreateTaskInput,
) -> Result<ApiResponse<Task>, String> {
    let task = storage::create_task(&state.db_path, input)?;
    Ok(ApiResponse::ok("Task created successfully.", Some(task)))
}

#[tauri::command]
pub fn list_tasks(state: State<'_, AppState>) -> Result<ApiResponse<TaskListData>, String> {
    let tasks = storage::list_tasks(&state.db_path)?;
    Ok(ApiResponse::ok(
        "Tasks loaded successfully.",
        Some(TaskListData { tasks }),
    ))
}

#[tauri::command]
pub fn update_task(
    state: State<'_, AppState>,
    id: String,
    updates: UpdateTaskInput,
) -> Result<ApiResponse<Task>, String> {
    let task = storage::update_task(&state.db_path, &id, updates)?;
    Ok(ApiResponse::ok("Task updated successfully.", Some(task)))
}

#[tauri::command]
pub fn delete_task(state: State<'_, AppState>, id: String) -> Result<ApiResponse<()>, String> {
    storage::delete_task(&state.db_path, &id)?;
    Ok(ApiResponse::ok("Task deleted successfully.", None))
}

#[tauri::command]
pub fn get_consistency_data(
    state: State<'_, AppState>,
    year: i32,
) -> Result<ApiResponse<Vec<crate::models::HeatmapData>>, String> {
    let data = storage::get_consistency_data(&state.db_path, year)?;
    Ok(ApiResponse::ok(
        "Consistency data loaded successfully.",
        Some(data),
    ))
}

#[tauri::command]
pub fn export_data(state: State<'_, AppState>) -> Result<Vec<u8>, String> {
    storage::export_database(&state.db_path)
}

#[tauri::command]
pub fn import_data(state: State<'_, AppState>, bytes: Vec<u8>) -> Result<ApiResponse<()>, String> {
    storage::import_database(&state.db_path, &bytes)?;
    Ok(ApiResponse::ok("Data imported successfully.", None))
}
