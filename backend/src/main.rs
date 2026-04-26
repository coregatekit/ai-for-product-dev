mod api;
mod domain;
mod repository;

use std::sync::Arc;

use axum::{routing::get, routing::post, Router};
use sqlx::sqlite::{SqliteConnectOptions, SqlitePoolOptions};
use tower_http::cors::CorsLayer;

use api::todo_handler::{create_todo, list_todos, SharedRepository};
use repository::sqlite_todo_repository::SqliteTodoRepository;

#[tokio::main]
async fn main() {
    let options = SqliteConnectOptions::new()
        .filename("todos.db")
        .create_if_missing(true);

    let pool = SqlitePoolOptions::new()
        .connect_with(options)
        .await
        .expect("failed to connect to SQLite");

    let repo: SharedRepository = Arc::new(
        SqliteTodoRepository::new(pool)
            .await
            .expect("failed to initialise todo repository"),
    );

    let app = Router::new()
        .route("/api/todos", get(list_todos))
        .route("/api/todos", post(create_todo))
        .with_state(repo)
        .layer(CorsLayer::permissive());

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3001")
        .await
        .expect("failed to bind port 3001");

    println!("Listening on http://0.0.0.0:3001");
    axum::serve(listener, app).await.expect("server error");
}

