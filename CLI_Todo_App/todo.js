import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const todos = [];

const addTodo = (todo) => {
  todos.push(todo);
  console.log("\nTodo added successfully!");
  showMenu();
};

const handleInput = (option) => {
  if (option === "1") {
    rl.question("\nEnter your todo: ", addTodo);
  } else if (option === "2") {
    if (!todos.length) console.log("\nOops! no todos for today.");
    else {
      console.log("\nYour Todos List: ");
      todos.forEach((todo, index) => {
        console.log(`${index + 1}. ${todo}`);
      });
    }
    showMenu();
  } else if (option === "3") {
    console.log("\nGood bye! Thanks for using our app\n");
    rl.close();
  } else {
    console.log("\nInvalid option! Please try again.");
    showMenu();
  }
};

const showMenu = () => {
  console.log("\n1. Add new Todo");
  console.log("2. View all Todos");
  console.log("3. Exit");

  rl.question("\nEnter your option: ", handleInput);
};

showMenu();
