use async_trait::async_trait;
use serde::{Deserialize, Serialize};
use thiserror::Error;

#[derive(Debug, Clone, Serialize, Deserialize, sqlx::FromRow)]
pub struct Todo {
    pub id: String,
    pub title: String,
}

impl Todo {
    pub fn new(id: String, title: String) -> Self {
        Self { id, title }
    }
}

#[derive(Debug, Error)]
pub enum TodoError {
    #[error("title must not be empty")]
    EmptyTitle,
    #[error(transparent)]
    Persistence(#[from] sqlx::Error),
}

#[async_trait]
pub trait TodoRepository: Send + Sync {
    async fn save(&self, todo: &Todo) -> Result<(), TodoError>;
    async fn find_all(&self) -> Result<Vec<Todo>, TodoError>;
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::Mutex;

    struct FakeTodoRepository {
        store: Mutex<Vec<Todo>>,
    }

    impl FakeTodoRepository {
        fn new() -> Self {
            Self {
                store: Mutex::new(vec![]),
            }
        }
    }

    #[async_trait]
    impl TodoRepository for FakeTodoRepository {
        async fn save(&self, todo: &Todo) -> Result<(), TodoError> {
            self.store.lock().unwrap().push(todo.clone());
            Ok(())
        }

        async fn find_all(&self) -> Result<Vec<Todo>, TodoError> {
            Ok(self.store.lock().unwrap().clone())
        }
    }

    #[tokio::test]
    async fn test_todo_new_creates_todo_with_given_fields() {
        let todo = Todo::new("1".to_string(), "Buy milk".to_string());
        assert_eq!(todo.id, "1");
        assert_eq!(todo.title, "Buy milk");
    }

    #[tokio::test]
    async fn test_fake_repository_save_persists_todo() {
        let repo = FakeTodoRepository::new();
        let todo = Todo::new("1".to_string(), "Buy milk".to_string());

        let result = repo.save(&todo).await;

        assert!(result.is_ok());
        let all = repo.find_all().await.unwrap();
        assert_eq!(all.len(), 1);
        assert_eq!(all[0].title, "Buy milk");
    }

    #[tokio::test]
    async fn test_fake_repository_find_all_returns_all_saved_todos() {
        let repo = FakeTodoRepository::new();
        repo.save(&Todo::new("1".to_string(), "First".to_string())).await.unwrap();
        repo.save(&Todo::new("2".to_string(), "Second".to_string())).await.unwrap();

        let all = repo.find_all().await.unwrap();

        assert_eq!(all.len(), 2);
    }
}
