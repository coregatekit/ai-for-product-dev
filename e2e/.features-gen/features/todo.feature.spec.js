// Generated from: features/todo.feature
import { test } from "playwright-bdd";

test.describe('Todo management', () => {

  test.beforeEach('Background', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('I open the home page', null, { page }); 
  });
  
  test('Add a new todo', async ({ When, Then, page }) => { 
    await When('I add a todo with title "Buy groceries"', null, { page }); 
    await Then('I should see "Buy groceries" in the todo list', null, { page }); 
  });

  test('View all todos after adding multiple items', async ({ When, Then, And, page }) => { 
    await When('I add a todo with title "Buy groceries"', null, { page }); 
    await And('I add a todo with title "Walk the dog"', null, { page }); 
    await Then('I should see "Buy groceries" in the todo list', null, { page }); 
    await And('I should see "Walk the dog" in the todo list', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/todo.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I open the home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"When I add a todo with title \"Buy groceries\"","stepMatchArguments":[{"group":{"start":24,"value":"\"Buy groceries\"","children":[{"start":25,"value":"Buy groceries","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I should see \"Buy groceries\" in the todo list","stepMatchArguments":[{"group":{"start":13,"value":"\"Buy groceries\"","children":[{"start":14,"value":"Buy groceries","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":15,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I open the home page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I add a todo with title \"Buy groceries\"","stepMatchArguments":[{"group":{"start":24,"value":"\"Buy groceries\"","children":[{"start":25,"value":"Buy groceries","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And I add a todo with title \"Walk the dog\"","stepMatchArguments":[{"group":{"start":24,"value":"\"Walk the dog\"","children":[{"start":25,"value":"Walk the dog","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then I should see \"Buy groceries\" in the todo list","stepMatchArguments":[{"group":{"start":13,"value":"\"Buy groceries\"","children":[{"start":14,"value":"Buy groceries","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And I should see \"Walk the dog\" in the todo list","stepMatchArguments":[{"group":{"start":13,"value":"\"Walk the dog\"","children":[{"start":14,"value":"Walk the dog","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end