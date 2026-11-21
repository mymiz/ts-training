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



const user3 = {
    name: "Dima"
};

const user4 = {
    name: "Alex"
};


function introduce(this: {name: string}, age: number, city: string, ): string {
    return `Name: ${this.name}, age: ${age}, city: ${city}`
};

console.log(introduce.call(user3,20,"Moscow"))
console.log(introduce.apply(user4,[25,"Kazan"]))

const updUser3 = introduce.bind(user3,30,"Sochi");
console.log(updUser3())