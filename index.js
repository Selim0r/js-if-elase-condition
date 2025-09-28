// 1. একটি সংখ্যাকে num নামে variable এ রাখো। চেক করো — এটি Even না Odd।

let num = 44;

if (num % 2 == 0) {
  console.log(num + " number is Even");
} else {
  console.log(num + " number is Odd");
}

//2. একটি সংখ্যাকে number নামে variable এ রাখো। বলো — এটি Positive, Negative, না Zero।

let number = 2;

if (number > 0) {
  console.log(number + " number is positive");
} else if (number < 0) {
  console.log(number + " number is negaive");
} else {
  console.log(number + " number is zero");
}

//age নামে variable এ বয়স রেখে চেক করো — সে Adult (18+) না Minor।

let age = 5;

if (age >= 18) {
  console.log("You are Adult");
} else {
  console.log("You are Minor");
}

//4. দুটি সংখ্যা a এবং b variable এ রেখে বলো — কোনটি বড়।

let a = 9;
let b = 9;
if (a > b) {
  console.log(a + " a is Big");
} else if (b > a) {
  console.log(b + " b is big");
} else {
  console.log("a and b is same");
}

//5. একটি সংখ্যা x variable এ রেখে চেক করো — এটি ৫ দ্বারা বিভাজ্য কিনা।

let x = 766;

if (x % 5 == 0) {
  console.log(x + " is Divisible by 5");
} else {
  console.log(x + " is not Divisible by 5");
}

//6. marks নামে variable এ নম্বর রেখে নিচের রুল অনুযায়ী Grade বের করো:

let mark = 67;

if (mark >= 80) {
  console.log("you got A");
} else if (mark >= 70) {
  console.log("you got B");
} else if (mark >= 60) {
  console.log("you got C");
} else {
  console.log("you got F");
}

//year নামে variable এ একটি বছর রেখে চেক করো — এটি Leap Year কি না।

let year = 2000;

if (year % 4 == 0) {
  console.log(year + " this year is Leap Year");
} else {
  console.log(year + " this year is not Leap Year");
}

//8. passwordLength নামে variable এ পাসওয়ার্ডের length সংখ্যা হিসেবে রেখে চেক করো — যদি ৮ বা তার বেশি হয় তবে “Strong”, না হলে “Weak”।

let passwordLength = 3;

if (passwordLength >= 8) {
  console.log("password is strong");
} else {
  console.log("password is weak");
}

//Num নামে variable এ একটি সংখ্যা রেখে চেক করো — এটি 10 থেকে 50 এর মধ্যে আছে কিনা।

let Num = 54;

if (Num >= 10 && Num <= 50) {
  console.log(Num + " number is perfect");
} else {
  console.log(Num + " number is not right");
}

//num1, num2, এবং operator নামে তিনটি variable রাখো (operator হবে "+", "-", "*", "/")। তারপর if–else দিয়ে সঠিক ফলাফল বের করো।

let num1 = 10;

let num2 = 5;

let operator = "%";

if (operator == "+") {
  console.log("result is " + num1 + num2);
} else if (operator == "-") {
  console.log("result is " + num1 - num2);
} else if (operator == "*") {
  console.log("result is " + num1 * num2);
} else if (operator == "/") {
  console.log("result is " + num1 / num2);
} else {
  console.log(" operator not found");
}
