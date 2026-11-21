const animal = {
    eat():string{
        return "Животное ест"
    }
}

const dog = Object.create(animal);

dog.name = "Bobik";

dog.bark = function bark():string{
    return "Гав!"
}

console.log(dog.name);
console.log(dog.bark());
console.log(dog.eat());