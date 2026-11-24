const animal = {
    name: "Animal",
        eat(){
            console.log("Животное ест")
        }
};

const dog = Object.create(animal)

dog.name = "Rex"

dog.bark = function bark(){
    console.log("Гав")
}

dog.eat()
dog.bark()

console.log(animal.name)
console.log(dog.name)



const user1 = {
    name: "Alex",
    age: 25,
    address: {
        city: "Moscow",
        street: "Lenina"
    }
};


const user2 = {...user1}

const user3 = structuredClone(user1)

user2.name = "Ivan"

user2.address.city = "Kazan"

user3.address.city = "Sochi"

console.log(user1)
console.log(user2)
console.log(user3)



const user = {
    name: "Alex",
    settings: {
        theme: "dark"
    }
};


const user4 = structuredClone(user)

function changeTheme(): void {
    console.log("Начало изменения")

    setTimeout(() => {
        user4.settings.theme = "light"
        console.log("Тема изменена")
    },1000)

    console.log("Ожидание")
}

changeTheme();
console.log(user.settings.theme)
console.log(user4.settings.theme)