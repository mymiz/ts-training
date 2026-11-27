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



// function getUser(): Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Пользователь получен")
//         },1000)
//     })
// };


// function getOrders(): Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Заказы получены")
//         },2000)
//     })
// };


// Promise.all([getUser(),getOrders()]).
// then((result) => {
//     console.log(result)
// }).
// catch((error) => {
//     console.log(error.message)
// }).
// finally(() => {
//     console.log("Загрузка завершена")
// })

// function getUser():Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Пользователь получен")
//         },1000)
//     })
// }

// function getOrders():Promise<string>{
//     return new Promise<string>((_,reject) => {
//         setTimeout(() => {
//             reject(new Error("Ошибка загрузки заказов"))
//         },2000)
//     })
// }

// function getPayments():Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Платежи получены")
//         },3000)
//     })
// }


// Promise.all([getUser(),getOrders(),getPayments()]).
// then((result) => {
//     console.log(result)
// }).
// catch((error) => {
//     console.log(error.message)
// }).
// finally(() => {
//     console.log("Загрузка завершена")
// })



// function getServer1(): Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Ответ первого сервера")
//         },3000)
//     })
// };

// function getServer2(): Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Ответ второго сервера")
//         },1000)
//     })
// };


// Promise.race([getServer1(),getServer2()]).
// then((result) => {
//     console.log(result)
// }).
// catch((error) => {
//     console.log(error)
// }).
// finally(() => {
//     console.log("Запрос завершён")
// })



// function getData(): Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Данные получены")
//         },4000)
//     })
// };

// function timeout():Promise<never>{
//     return new Promise<never>((_,reject) => {
//         setTimeout(() => {
//             reject(new Error("Время ожидания истекло"))
//         },2000)
//     })
// };

// Promise.race([getData(), timeout()]).
// then((result) => {
//     console.log(result)
// }).
// catch((error) => {
//     console.log(error.message)
// }).
// finally(() => {
//     console.log("Запрос завершён")
// })



// function getUser(): Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Пользователь получен")
//         },1000)
//     })
// };


// function getOrders(): Promise<string>{
//     return new Promise<string>((_,reject) => {
//         setTimeout(() => {
//             reject("Ошибка загрузки заказов")
//         },2000)
//     })
// };


// function getPayments():Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Платежи получены")
//         },3000)
//     })
// };


// Promise.allSettled([getUser(),getOrders(),getPayments()]).
// then((results) => {
//     let successCount = 0
//     let errorCount = 0
//     for(const result of results) {
//         if(result.status === "fulfilled"){
//             successCount += 1
//             console.log(result.value)
//         }
//         else{
//             errorCount += 1
//             console.log(result.reason)
//         }
//     }
//     console.log(`Успешных: ${successCount}`);
//     console.log(`Ошибок: ${errorCount}`)
// }).
// finally(() => {
//     console.log("Запрос завершён")
// })



// function getServer1():Promise<string>{
//     return new Promise<string>((_,reject) => {
//         setTimeout(() => {
//             reject(new Error ("Сервер недоступен"))
//         },1000)
//     })
// };


// function getServer2(): Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Ответ второго сервера")
//         },3000)
//     })
// };


// function getServer3(): Promise<string>{
//     return new Promise<string>((resolve) => {
//         setTimeout(() => {
//             resolve("Ответ третьего сервера")
//         },2000)
//     })
// };


// Promise.any([getServer1(), getServer2(), getServer3()]).
// then((result) => {
//     console.log(result)
// }).
// catch((error) => {
//     console.log(error.message)
// }).
// finally(() => {
//     console.log("Запрос завершён")
// })


<<<<<<< HEAD
// function getServer1(): Promise<never>{
//     return new Promise<never>((_,reject) => {
//         setTimeout(() => {
//             reject(new Error("Ошибка первого сервера"))
//         },3000)
//     })
// };


// function getServer2(): Promise<never>{
//     return new Promise<never>((_,reject) => {
//         setTimeout(() => {
//             reject(new Error("Ошибка второго сервера"))
//         },1000)
//     })
// };


// function getServer3():Promise<never>{
//     return new Promise<never>((_,reject) => {
//         setTimeout(() => {
//             reject(new Error("Ошибка третьего сервера"))
//         },2000)
//     })
// };


// Promise.any([getServer1(),getServer2(),getServer3()]).
// catch((errors) => {
//     console.log(errors.message);
//     console.log(errors.errors);

//     for(const error of errors.errors){
//         console.log(error.message)
//     }
// }).
// finally(() => {
//     console.log("Запрос завершен")
// })
=======
function getServer1(): Promise<never>{
    return new Promise<never>((_,reject) => {
        setTimeout(() => {
            reject(new Error("Ошибка первого сервера"))
        },3000)
    })
};


function getServer2(): Promise<never>{
    return new Promise<never>((_,reject) => {
        setTimeout(() => {
            reject(new Error("Ошибка второго сервера"))
        },1000)
    })
};


function getServer3():Promise<never>{
    return new Promise<never>((_,reject) => {
        setTimeout(() => {
            reject(new Error("Ошибка третьего сервера"))
        },2000)
    })
};


Promise.any([getServer1(),getServer2(),getServer3()]).
catch((errors) => {
    console.log(errors.message);
    console.log(errors.errors);

    for(const error of errors.errors){
        console.log(error.message)
    }
}).
finally(() => {
    console.log("Запрос завершен")
})
>>>>>>> f9a42b026dccdf21b9503935cefa96f4f021d14c
