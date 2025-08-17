function createObject<K extends string, V>(keys: K[], values: V[]): Record<K, V> {
    if (keys.length !== values.length) {
        throw new Error("Keys and values must have the same length.");
    }

    const result = {} as Record<K, V>;

    for (let i = 0; i < keys.length; i++) {
        result[keys[i]] = values[i];
    }

    return result;
}

const keys = ['name', 'age', 'email'];
const values = ['hnhat', 19, 'hn@gmail.com'];

const user = createObject(keys, values);
console.log(user);
