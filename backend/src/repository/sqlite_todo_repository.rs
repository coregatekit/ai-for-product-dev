use async_trait::async_trait;
use sqlx::SqlitePool;

use crate::domain::todo::{Todo, TodoError, TodoRepository};

pub struct SqliteTodoRepository {
    pool: SqlitePool,
}

impl SqliteTodoRepository {
    pub async fn new(pool: SqlitePool) -> Result<Self, TodoError> {
        sqlx::query(
            "CREATE TABLE IF NOT EXISTS todos (id TEXT PRIMARY KEY, title TEXT NOT NULL)",
        )
        .execute(&pool)
        .await?;
        Ok(Self { pool })
    }
}

#[async_trait]
impl TodoRepository for SqliteTodoRepository {
    async fn save(&self, todo: &Todo) -> Result<(), TodoError> {
        sqlx::query("INSERT INTO todos (id, title) VALUES (?, ?)")
            .bind(&todo.id)
            .bind(&todo.title)
            .execute(&self.pool)
            .await?;
        Ok(())
    }

    async fn find_all(&self) -> Result<Vec<Todo>, TodoError> {
        let rows = sqlx::query_as::<_, Todo>("SELECT id, title FROM todos ORDER BY rowid ASC")
            .fetch_all(&self.pool)
            .await?;
        Ok(rows)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use sqlx::sqlite::SqlitePoolOptions;

    async fn in_memory_repo() -> SqliteTodoRepository {
        let pool = SqlitePoolOptions::new()
            .connect("sqlite::memory:")
            .await
            .unwrap();
        SqliteTodoRepository::new(pool).await.unwrap()
    }

    #[tokio::test]
    async fn test_save_and_find_all_returns_saved_todo() {
        let repo = in_memory_repo().await;
        let todo = Todo::new("abc-1".to_string(), "Buy milk".to_string());

        repo.save(&todo).await.unwrap();
        let all = repo.find_all().await.unwrap();

        assert_eq!(all.len(), 1);
        assert_eq!(all[0].id, "abc-1");
        assert_eq!(all[0].title, "Buy milk");
    }

    #[tokio::test]
    async fn test_find_all_returns_todos_in_insertion_order() {
        let repo = in_memory_repo().await;
        repo.save(&Todo::new("1".to_string(), "First".to_string())).await.unwrap();
        repo.save(&Todo::new("2".to_string(), "Second".to_string())).await.unwrap();

        let all = repo.find_all().await.unwrap();

        assert_eq!(all[0].title, "First");
        assert_eq!(all[1].title, "Second");
    }
}
