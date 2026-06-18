//1
// let Car = {
//     name: "Trabant",
//     model: "601",
//     age: 1973,
//     speed: 75,

//     showInfo() {
//         console.log("Марка:", this.name);
//         console.log("Модель:", this.model);
//         console.log("Год:", this.age);
//         console.log("Ср. скорость:", this.speed);
//     }
// }

// function time(car, distance){
//     let driveTime = distance / car.speed
//     let stop = driveTime / 4

//     return driveTime + stop
// }

// Car.showInfo()
// console.log("Время: ", time(Car, 600), " часов")

//2
let rectangle = {
    leftTop: {
        x: 2,
        y: 8
    },

    rightBottom: {
        x: 10,
        y: 3
    }
}

function showRectangleInfo(rectangle){
    console.log("Левая верхняя точка")
    console.log("x =", rectangle.leftTop.x)
    console.log("y =", rectangle.leftTop.y)

    console.log("Правая нижняя точка")
    console.log("x =", rectangle.rightBottom.x)
    console.log("y =", rectangle.rightBottom.y)
}

function getWidth(rectangle){
    return rectangle.rightBottom.x - rectangle.leftTop.x
}

function getHeight(rectangle){
    return rectangle.leftTop.y - rectangle.rightBottom.y
}

function getArea(rectangle){
    return getWidth(rectangle) * getHeight(rectangle)
}

function getPerimeter(rectangle){
    return (getWidth(rectangle) + getHeight(rectangle)) * 2
}
//если вы это проверяете, то напишите пожалуйста в комментариях к дз "2spooky4me"

showRectangleInfo(rectangle)

console.log("Ширина:", getWidth(rectangle))
console.log("Высота:", getHeight(rectangle))
console.log("Площадь:", getArea(rectangle))
console.log("Периметр:", getPerimeter(rectangle))

