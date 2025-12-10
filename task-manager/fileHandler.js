const fs = require('fs'); //import fs module


function saveTasks(filePath, tasks) {
    try {
        const jsonData = JSON.stringify(tasks, null, 2); // Converts tasks arr to JSON > null means all properties included; 2 is spaces to use for output to make it readable.
        fs.writeFileSync(filePath, jsonData, 'utf8'); // Write the JSON string to the specified file
        console.log(`Tasks successfully saved to ${filePath}`);
        } catch (err) {
        console.error(`Error saving tasks to ${filePath}:`, err);
  }
}

const gracieTasks = [
    'Pet Cats',
    'Update Slack',
    'Winter Break Fun Stuff'
];

saveTasks('tasks.json', gracieTasks);

function loadTasks(filePath) {
   if (fs.existsSync('tasks.json')) {
   const jsonString = fs.readFileSync('tasks.json', 'utf8');
    try {
            return JSON.parse(jsonString);
        } catch (err) {
            console.error("Error parsing JSON file:", err);
            return []; // Returns empty array if parse fails.
        }
    } else {
        console.log('No file found. Returning empty array...');
        return [];
    }
}

const tasks = loadTasks('fileHandler.js');
console.log(tasks);


module.exports = {
    saveTasks,
    loadTasks
};
