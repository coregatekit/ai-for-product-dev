use std::sync::Arc;

use axum::{
    extract::State,
    http::StatusCode,
    response::IntoResponse,
    Json,
};
use serde::Deserialize;
use uuid::Uuid;

use crate::domain::todo::{Todo, TodoRepository};

pub type SharedRepository = Arc<dyn TodoRepository>;

#[derive(Debug, Deserialize)]
pub struct CreateTodoRequest {
    pub title: String,
}

pub async fn list_todos(
    State(repo): State<SharedRepository>,
) -> impl IntoResponse {
    match repo.find_all().await {
        Ok(todos) => Json(todos).into_response(),
        Err(_) => StatusCode::INTERNAL_SERVER_ERROR.into_response(),
    }
}

pub async fn create_todo(
    State(repo): State<SharedRepository>,
    Json(payload): Json<CreateTodoRequest>,
) -> impl IntoResponse {
    if payload.title.trim().is_empty() {
        return StatusCode::UNPROCESSABLE_ENTITY.into_response();
    }
    let todo = Todo::new(Uuid::new_v4().to_string(), payload.title.trim().to_string());
    match repo.save(&todo).await {
        Ok(()) => (StatusCode::CREATED, Json(todo)).into_response(),
        Err(_) => StatusCode::INTERNAL_SERVER_ERROR.into_response(),
    }
}
