const path = require('path');
const fs = require('fs');
const taskManager = require('/Users/kimi/Documents/launchcode/practice/practice-importing-modules-Kim-H/task-manager/taskManager.js');
const fileHandler = require('/Users/kimi/Documents/launchcode/practice/practice-importing-modules-Kim-H/task-manager/fileHandler.js');
const gracieTasks = [
    'Pet Cats',
    'Update Slack',
    'Winter Break Fun Stuff'
];

let newAppTask = 'Attend a holiday party'

console.log(fileHandler.loadTasks('tasks.json')); // Loading existing tasks.

const newStuff = console.log(taskManager.addTask(gracieTasks, newAppTask)); // Adding new task to list - 'Attend a holiday party'

const listed = taskManager.listTasks(gracieTasks); // Lists all tasks

const saved = fileHandler.saveTasks('tasks.json', gracieTasks); // Saves update.

