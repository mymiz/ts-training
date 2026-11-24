function loadData():void {
    console.log("Начало загрузки")

    setTimeout(() => {
        console.log("Данные получены")
    },2000)

    console.log("Ожидание ответа...")
};

loadData();