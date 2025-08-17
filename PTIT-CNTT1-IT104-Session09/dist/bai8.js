"use strict";
function createObject(keys, values) {
    if (keys.length !== values.length) {
        throw new Error("Keys and values must have the same length.");
    }
    const result = {};
    for (let i = 0; i < keys.length; i++) {
        result[keys[i]] = values[i];
    }
    return result;
}
const keys = ['name', 'age', 'email'];
const values = ['hnhat', 19, 'hn@gmail.com'];
const user = createObject(keys, values);
console.log(user);
