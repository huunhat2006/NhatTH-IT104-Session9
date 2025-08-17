class User {
    readonly id: number; 
    name: string;
    email: string;
    age?: number;

    constructor(id: number, name: string, email: string, age?: number) {
        this.id = id;
        this.name = name;
        this.email = email;
        if (age !== undefined) {
            this.age = age;
        }
    }
}

function updateUser(
    user: User,
    updates: {
        id?: number;
        name?: string;
        email?: string;
        age?: number;
    }
): User | string {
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
