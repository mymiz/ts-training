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