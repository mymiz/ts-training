function checkLogin(username:string, password:string): void{
    if(!username || !password){
        console.log("Не хватает данных")
    }
    else{
        console.log("Вход разрешен")
    }
}

checkLogin("Dima", "12345"); // Вход разрешён
checkLogin("", "12345");     // Не хватает данных
checkLogin("Dima", "");      // Не хватает данных



function createMultiplier(multiplier:number){
    return function resultmulti(value: number){
        return value * multiplier
    }
};

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5));
console.log(double(10));
console.log(triple(5));