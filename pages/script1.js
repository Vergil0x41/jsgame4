let name = prompt("Введите ваше имя: ")
let year = +prompt("Введите ваш год рождения: ")
let now = +prompt("Введите нынешный год: ")

function age(year, now) {
    let result = now - year
    return result
}
console.log(name + ", ваш возраст " + age(year, now))

