const user1 = {
    name: "Dima",
    age: 20,
    city: "Moscow"
};

const user2 = { ...user1 };

user2.name = "Alex"
user2.city = "Kazan"

console.log(user1);
console.log(user2);


const original = {
    name: "Anna",
    settings: {
        theme: "dark"
    }
};

const copy = structuredClone(original);

copy.settings.theme = "light";

console.log(original.settings.theme);