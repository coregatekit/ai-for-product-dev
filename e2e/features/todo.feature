Feature: Todo management

  Background:
    Given I open the home page

  Scenario: Add a new todo
    When I add a todo with title "Buy groceries"
    Then I should see "Buy groceries" in the todo list

  Scenario: View all todos after adding multiple items
    When I add a todo with title "Buy groceries"
    And I add a todo with title "Walk the dog"
    Then I should see "Buy groceries" in the todo list
    And I should see "Walk the dog" in the todo list
