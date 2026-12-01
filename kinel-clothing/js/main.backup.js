// const collections = [
//   {
//     title: "Jean Material",
//     description: "SOme description goes here",
//     price: 5000,
//   },
//   {
//     title: "Jean Material",
//     description: "SOme description goes here",
//     price: 5000,
//   },
//   {
//     title: "Jean Material",
//     image: "https://image.com",
//     description: "Some description goes here",
//     price: 5000,
//     content: "lorem ipsum",
//   },
// ];

// const firstName = "Abass";
// let lastName = "Makinde";
// const age = 18;
// let state = "Lagos";
// let isMale = true;
// const country = null;

// lastName = "null";

// console.log(firstName);
// console.log(typeof false);
// console.log(age);
// console.log(state);
// console.log(isMale);
// console.log(country);

// let balance = 500;

// balance = balance + 1000;

// console.log(balance);

// const firstNumber = 50;
// const secondNumber = 65;

// const addition = firstNumber + secondNumber;
// const subtraction = firstNumber - secondNumber;
// const multiplication = firstNumber * secondNumber;
// console.log(addition);
// console.log(subtraction);
// console.log(multiplication);

// const taofeekData = {
//   firstName: "Taofeek",
//   lastName: "Adekunle",
//   age: 10,
//   state: "Abuja",
//   country: "Nigeria",
//   isMale: true,
// };

// const mariamData = {
//   firstName: "Mariam",
//   lastName: "Afolabi",
//   age: 9,
//   state: "Lagos",
//   country: "Nigeria",
//   isMale: false,
// };

// console.log(taofeekData.age);
// console.log(mariamData.country);

// const students = [
//   {
//     firstName: "Taofeek",
//     lastName: "Adekunle",
//     age: 10,
//     state: "Abuja",
//     country: "Nigeria",
//     isMale: true,
//   },
//   {
//     firstName: "Mariam",
//     lastName: "Afolabi",
//     age: 9,
//     state: "Lagos",
//     country: "Nigeria",
//     isMale: false,
//   },
// ];
// console.log(students);

// const discount = 300;

// const collections = [
//   {
//     image: "https://image.com",
//     item: "Item one",
//     description: "some description",
//     amount: 4500 - discount,
//   },
//   {
//     image: "https://image.com",
//     item: "Item two",
//     description: "some description",
//     amount: 4500 - discount,
//   },
//   {
//     image: "https://image.com",
//     item: "Item three",
//     description: "some description",
//     amount: 4500 - discount,
//   },
//   {
//     image: "https://image.com",
//     item: "Item four",
//     description: "some description",
//     amount: 4500 - discount,
//   },
// ];
// console.log(collections);

// const names = [
//   "Hammid",
//   "Thonia",
//   "Damilola",
//   "Mariam",
//   "Taofeek",
//   "Abass",
//   "Wole",
// ];
// console.log(names);
// console.log(names.length);
// names.push("Ridwan"); // .push() is to add to array
// console.log(names);
// names.pop(); // first in, last out
// names.pop();
// console.log(names);
// // 0, 1, 2, 3, 4, 5
// const ages = [10, 11, 13, 14, 15, 16];
// const isMale = [true, false, false, false, true, true];
// const object = {
//   name: "Abass", // 1: 0
//   age: 16, // 2
//   isMale: true, // 3
// }; // key:value
// const array = [1, 2, 4, "abass", true, null]; // data type: string, number, boolean, null

// console.log(names); // text start ""
// console.log(ages); // real number, whole number 1,2,3 10, 12345
// console.log(isMale); // true or false 1 or 0 binary

// index
// maths graph or dimension or geography (space, long, lat) = four cardinal points = NEWS = -1 0 1 2 3

// add to your array = a black box

const name = "Abass";
let age = 45;

function addToArray(input) {
  console.log(input);
  return input;
}

function print() {
  // console.log("Welcome to Kinel");
}

function login(email, password) {
  console.log(email);
  console.log(password);
}

// console.log(addToArray("Lagos"));
// console.log(print());

// login("abass@gmail.com", "Kinel");

// login();

const cities = ["Lagos", "Emele", "GRA", "Kaduna", "Ibadan"];

function addCity(city) {
  cities.push(city);
  console.log(cities);
}

function removeCity() {
  cities.pop();
  console.log(cities);
}

addCity("Ikire");
addCity("Osun");
addCity("Ore");
addCity("Epe");
