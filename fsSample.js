
const fs = require("fs");

const users = [
    { id: 1, name: "Anu", age: 22 },
    { id: 2, name: "Rahul", age: 25 },
    { id: 3, name: "Meera", age: 21 }
];
let data = JSON.stringify(users)
fs.writeFile("file.json", data, (err) => {
    if (err) {
        console.log(err);
        return;
    }



})
