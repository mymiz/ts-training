function start(): void {
    console.log("Начало")
    process()
    console.log("Конец")
}

function process(): void {
    console.log("Обработка")
    finish()
    console.log("Обработка завершена")
}

function finish(): void {
    console.log("Готово")
}

start()