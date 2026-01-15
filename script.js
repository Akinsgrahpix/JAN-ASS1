// Answer1
let weather = "rainy";
if (weather === "rainy"){
    console.log("Take an umbrella");
} else{
    console.log("wear sunglass");
}

let temperature = 30;
if (temperature > 30){
    console.log("its hot water");
} else if (temperature > 20){
    console.log("The weather is normal");
} else{
    console.log("its cold water");
}


// Answer3
let number = 10;
if (number > 0){
    console.log("The number is positive");
}else if (number < 0){
    console.log("The number is negative");
}else {
    console.log("The number is zero");
}

// Answer4
let day = 3;
switch (day){
    case 1:
    console.log("Monday");
    break;
    
    case 2:
        console.log("Tuesday");
        break;


        case 3:
            console.log("Wednesday");
            break;

                default:
                    console.log("Another day");
}

// Answer7
function addNumber (a, b){
    return a + b;
}
let result= addNumber(5, 3);
console.log(result);

// Answer8 
function check (number){
    if (number % 2 === 0){
        return "Even";
    }else {
        return "Odd";
    }
}

console.log(check (7));
console.log(check (10));

// Answer9
function greet(name){
    console.log("hello," + name);
}
greet ("Ahmad");
greet ("Ahmad");

// Answer 10 Arrow
const add = (a, b) => a + b;
console.log(add (5, 3)); 


// Answer 10 Ternary
let numbers = 7;
let results = numbers % 2 === 0 ? "Even" : "Odd";
console.log(results)



// Answer1
let a = 10;
let b = 20;
if (a > b){
    console.log(a + "is greater");
}else if (b > a){
    console.log(b + "is greater");
}else{
    console.log("both number are equal");
}



// Answer2
let age = prompt ("64");
age =  (age);
if (age > 18){
    console.log ("you are a minor");
}else if  (age >=  59 ){
    console.log("you are an adult");
}else{
    console.log("you are a senior citizen");
}

// Answer3
let number1 = prompt ("10")
number1 = Number (number1);
if (number1 % 2 === 0){
    console.log ("Even");
}else{
    console.log("odd");
}

// Answer4
let number2 = 7;
if (number2 % 2 === 0){
    console.log("Even");
}else {
    console.log("Odd");
}

// Answer5
let score = 66;
if (score >= 90 && score <= 100){
    console.log("A");
}else if (score >= 80 && score <= 89){
    console.log("B");
}else if (score >= 70 && score <= 79){
    console.log("C");
}else if (score >= 60 && score <= 69){
    console.log("D");
}else {
    console.log("F");
}

// Answer5
let dayNumber = 3;
switch (day){
    case 1:
    console.log("Monday");
    break;
    
    case 2:
        console.log("Tuesday");
        break;


        case 3:
            console.log("Wednesday");
            break;

            case 4:
                console.log("Thursday")
                break;
                    case 3:
            console.log("Friday");
            break;

            case 4:
                console.log("Saturday")
                break;
                default:
                    console.log("Sunday");
}

// Answer6
let fruit = "Apple";
switch (fruit){
    case "Apple":
        console.log("Apple is red");
        break;
        
        case "Banana":
        console.log("Banana is Yellow");
        break;

        case "Orange":
        console.log("Orange is Orange");
        break;

        case "Mango":
        console.log("Unknow color");
        break;
}

// Answer7
let number3 = 12;
let result3 = number3 > 10 ? "Big number" : "Small number";
console.log(result3)


// Answer8
let year = 2024;
let result1 = (year % 4 === 0 && year % 100 !== 0) || 
year % 400 === 0
? "leap year" : "not leap year";
console.log(result1);

// Answer9
let balance = 5000;
let amount = 3000;
if (balance >= amount){
    console.log("withdrawal successful");
}else {
    console.log("Insufficient funds");
}

// Answer10
let trafficlight = "yellow";
switch (trafficlight){
    case "red":
        console.log("stop");
        break;

        case "yellow":
        console.log("get ready");
        break;

        case "green":
        console.log("go");
        break;

        default:
            console.log("invalid color");
}