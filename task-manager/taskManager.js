  const gracieTasks = [
    'Pet Cats',
    'Update Slack',
    'Winter Break Fun Stuff'
];

function addTask(tasks, task) {
    if (!Array.isArray(tasks)) {
        console.error("First parameter 'tasks' must be an array.");
        return;
    }
    tasks.push(task);

    return tasks;
}

let kimTasks = ['Do LaunchCode homework', 'Ask Alicia questions', 'Troll Mike in the chat']; // test
let newTask = ["React to Gracie's Slack post"]; // test

addTask(kimTasks, newTask); // test

// console.log(kimTasks); Test to make sure the array is working with add as expected.

 
function listTasks(tasks) {
    console.log(tasks);
}

// listTasks(kimTasks);

module.exports = {
    addTask,
    listTasks
};
