"use strict";
class User {
    constructor(id, name, email, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        if (age !== undefined) {
            this.age = age;
        }
    }
}
function updateUser(user, updates) {
    if (updates.id !== undefined && updates.id !== user.id) {
        return "Id cannot be changed";
    }
    const newId = user.id;
    const newName = updates.name !== undefined ? updates.name : user.name;
    const newEmail = updates.email !== undefined ? updates.email : user.email;
    const newAge = updates.age !== undefined ? updates.age : user.age;
    return new User(newId, newName, newEmail, newAge);
}
const user1 = new User(1, "Alice", "alice@example.com");
const result1 = updateUser(user1, { name: "Alice Johnson" });
console.log(result1);
const result2 = updateUser(user1, { id: 2, name: "Hacker" });
console.log(result2);
