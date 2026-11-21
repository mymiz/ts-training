const user1 = {
    name: "Dima",

    getInfo(): string{
        return `Пользователь: ${this.name}`
    } 
}

const user2 = {
    name: "Alex",
    getInfo: user1.getInfo
};

console.log(user1.getInfo());

console.log(user2.getInfo());