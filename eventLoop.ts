// function loadData():void {
//     console.log("Начало загрузки")

//     setTimeout(() => {
//         console.log("Данные получены")
//     },2000)

//     console.log("Ожидание ответа...")
// };

// loadData();



// function runTasks(): void{
//     console.log("Начало");

//     setTimeout(() => {
//         console.log("Макрозадача")
//     },0)

//     queueMicrotask(() => {
//         console.log("Микрозадача 1")
//     });

//     console.log("Обработка")

//     queueMicrotask(() => {
//         console.log("Микрозадача 2")
//     })

//     console.log("Конец")
// }

// runTasks()



// function getData(): Promise<string> {
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Данные получены")
//         },2000)
//     })
// };

// getData().then((result) => {
//     console.log(result)
// })

// function checkAccess(age:number): Promise<string>{
//     return new Promise<string>((resolve,reject) => {
//         if(age >= 18){
//             resolve("Доступ разрешен")
//         }
//         else{
//             reject("Доступ запрещен")
//         }
//     })
// }

// checkAccess(15).
//     then((accept) => {
//         console.log(accept)
//     })
//     .catch((forbidden) => {
//         console.log(forbidden)
//     })
// checkAccess(20).
//     then((accept) => {
//         console.log(accept)
//     })
//     .catch((forbidden) => {
//         console.log(forbidden)
//     })



// function checkPassword(password: string): Promise<string>{
//     return new Promise<string>((resolve, reject) => {
//         if(password === "admin123"){
//             resolve("Вход выполнен")
//         }
//         else{
//             reject("Неверный пароль")
//         }
//     })
// };

// checkPassword("amiasd12").
// then((rightPassword) => {
//     console.log(rightPassword)
// })
// .catch((incorrectPassword) => {
//     console.log(incorrectPassword)
// })
// .finally(() => {
//     console.log("Проверка завершена")
// })

// checkPassword("admin123").
// then((rightPassword) => {
//     console.log(rightPassword)
// })
// .catch((incorrectPassword) => {
//     console.log(incorrectPassword)
// })
// .finally(() => {
//     console.log("Проверка завершена")
// })



// function calculate(num: number): Promise<number>{
//     return new Promise<number>((resolve) => {
//         resolve(num)
//     })
// }

// calculate(10).
//     then((value) => {
//         return value*2
//     }).
//     then((value) => {
//         return value+30
//     }).
//     then((value) => {
//         return value/5
//     }).
//     then((value) => {
//         console.log(value)
//     }).
//     finally(() => {
//         console.log("Вычисления завершены")
//     })



// function divide(num: number, divisor: number): Promise<void>{
//     return new Promise<number>((resolve) => {
//         resolve(num)}).
//         then((value) => {
//             if(divisor === 0){
//                 throw new Error("На ноль делить нельзя")
//             }
//             else{return value / divisor}
//         }).
//         then((result) => {
//             console.log(result)
//         }).
//         catch((error) => {
//             return console.log(error.message)
//         }).
//         finally(() => {
//             return console.log("Вычисление завершено")
//         })
// }

// divide(10, 2);
// divide(10, 0);



function getUser(): Promise<string>{
    return new Promise<string>((resolve) => {
        setTimeout(() => {
            resolve("Пользователь получен")
        },1000)
    })
};


function getOrders(): Promise<string>{
    return new Promise<string>((resolve) => {
        setTimeout(() => {
            resolve("Заказы получены")
        },2000)
    })
};


Promise.all([getUser(),getOrders()]).
then((result) => {
    console.log(result)
}).
catch((error) => {
    console.log(error.message)
}).
finally(() => {
    console.log("Загрузка завершена")
})