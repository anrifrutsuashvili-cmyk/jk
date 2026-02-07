const name = "Anri";
const lastName = "pretsuashvili";

const age = 10;
const year = 2026;
const arr1 = ["apple", "kfc", 35, 45, age, year];

console.log(arr1);

const arr2 = ["hello", "kfc", 35, 45, age, year];

console.log(arr2[3]);

arr1[4] = "Anri";
console.log(arr1[4]);

const arr3 = ["Apple", "Orange", "banana"];
console.log(arr3);

console.log("Index of banana is:", arr3.indexOf("banana"));

console.log(arr1.includes("Orange"));
console.log(arr1.includes("banana"));
console.log(arr1.includes("Apple"));

const cars = ["Porsche", "lamborgini", "Mercedes", "honda"];

if (cars.includes("Porsche")) {
  console.log("Porsches Index is", cars.indexOf("Porsche"));
} else {
  console.log("Porsche is not here");
}

const fruits = ["Apple", "Banana", "Pineapple", "Pomogrenade"];

if (fruits.includes("Banana")) {
  console.log("Bananas Index is", fruits.indexOf("Banana"));
} else {
  console.log("Banana is not part of arr");
}

let whiteSpace = "hello Neighbor";

console.log(whiteSpace);
whiteSpace = whiteSpace.trim();
console.log(whiteSpace);

const specialArray = ["age", "year", "something", 2026];

let arrayLength = specialArray.length;

console.log(arrayLength);

console.log(typeof arrayLength);

console.log(specialArray[arrayLenght - 1]);

const uniqueName = "Kepler";
console.log(uniqueName, "is 2 years old");
console.log(`${uniqueName}, "is 2 years old"`);

const favGame = "Minecraft";
console.log(`ჩემი საყვარელი თამაშია ${favGame}`);
