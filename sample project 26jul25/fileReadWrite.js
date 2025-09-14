"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
function readFromFile() {
    try {
        fs.readFile('sample.json', 'utf8', function (err, data) {
            if (err) {
                console.log(err);
            }
            else {
                console.log(data);
            }
        });
    }
    catch (err) {
        console.error('Error in reading file', err);
    }
}
// readFromFile()
function writeToFile() {
    var data = JSON.stringify({
        users: [
            { id: 10, name: 'Test User', position: 'Test Engg' },
            { id: 11, name: 'Test User1', position: 'Test Lead' },
        ]
    }, null, 2);
    fs.writeFile('user.json', data, 'utf8', function (err) {
        if (err) {
            console.log(err);
        }
        else {
            console.log('File has to be written...');
        }
    });
}
writeToFile();
