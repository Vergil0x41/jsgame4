let count = +prompt("Сколько примеров вы хотите решить: (например 10)")

function primeri(){
    return Math.round(Math.random() * 3)
    //Заменяем числа знаками -> 0 = plus, 1 = minus, 2 = mult(умножение), 3 = dev(деление) потому что рандом не принимает знаки
}

function random() {
    return Math.round(Math.random() * 10)
}

for(let i = 0; i < count; i++){
    let a = random()
    let b = random()
    if(primeri() == 0 && a > b && a % b == 0){
        let primer = +prompt(a +  ' + ' + b + ' =')
        let response = primer == (a + b) ? "Ваш ответ верный - " + primer : "Ваш ответ не верный - " + primer + "! Правильный ответ - " + (a + b) + "!"
        console.log(response)
        
    }else if(primeri() == 1 && a > b && a % b == 0){
        let primer = +prompt(a +  ' - ' + b + ' =')
        let response = primer == (a - b) ? "Ваш ответ верный - " + primer : "Ваш ответ не верный - " + primer + "! Правильный ответ - " + (a - b) + "!"
        console.log(response);
        
    }else if(primeri() == 2 && a > b && a % b == 0){
        let primer = +prompt(a +  ' * ' + b + ' =')
        let response = primer == (a * b) ? "Ваш ответ верный - " + primer : "Ваш ответ не верный - " + primer + "! Правильный ответ - " + (a * b) + "!"
        console.log(response) 
        
    }else if(primeri() == 3 && a > b && a % b == 0){
        let primer = +prompt(a +  ' : ' + b + ' =')
        let response = primer == (a / b) ? "Ваш ответ верный - " + primer : "Ваш ответ не верный - " + primer + "! Правильный ответ - " + (a / b) + "!"
        console.log(response)
        
    }else {
        i -= 1
    }
}
