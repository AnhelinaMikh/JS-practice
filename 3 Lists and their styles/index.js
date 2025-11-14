// Lists and formatting

// 1 — Simple function to join two strings
function SplitString(str1, str2) {
  const fullString = str1 + " " + str2;
  console.log(fullString);
}

SplitString("Hello", "World");
SplitString("Style", "Sheets");
SplitString("IT", "STEP");

// 2 — Calculator with switch-case
function Calculator(num1, num2, operator) {
  switch (operator) {
    case "+": {
      const result = num1 + num2;
      SplitString(`${num1} + ${num2} =`, result);
      break;
    }
    case "-": {
      const result = num1 - num2;
      SplitString(`${num1} - ${num2} =`, result);
      break;
    }
    case "*": {
      const result = num1 * num2;
      SplitString(`${num1} * ${num2} =`, result);
      break;
    }
    case "/": {
      if (num2 === 0) {
        console.error("Cannot divide by zero");
        break;
      }
      const result = num1 / num2;
      SplitString(`${num1} / ${num2} =`, result);
      break;
    }
    default:
      console.error("Unsupported operation");
  }
}

Calculator(23, 24, "+");
Calculator(99, 999, "/");
Calculator(1, 766, "*");

// 3 — Function with default parameter
function HI(name = "Ivan") {
  console.log(`Hello ${name}`);
}

HI();
HI("Andrej");

// 4 — Generate headers dynamically
function GetHeaders(count) {
  const str = "Header level:";
  let html = "";

  for (let i = 1; i <= count; i++) {
    html += `<h${i} class="Item${i}">${str} ${i}</h${i}>`;
  }

  document.body.innerHTML = html;
}

GetHeaders(5);

// 5 — IIFE (Immediately Invoked Function Expression)
(function () {
  console.log("Hello from IIFE!");
})();

// 6 — Function expression stored in a constant
const answer = function (userResponse) {
  console.log(userResponse);
};

// 7 — Arrow function (commonly used)
const randomNumber = (userNumber) => Math.floor(Math.random() * userNumber);

const num = randomNumber(100);
console.log(num);

const getInfoAboutMe = (name, surname, age, it) => {
  const me = [name, surname, age, it];
  console.table(me);
};

getInfoAboutMe("Lina", "Mih", 36, "FS");

// Console types
console.info("Alert!");
console.error("Error!");
console.warn("Warning!");

console.time("Task");
for (let i = 0; i < 1_000_000; i++) {}
console.timeEnd("Task");

console.assert(2 + 2 === 5, "Assertion failed");

// Styled console message
console.log("%c Message with styles", "color: green; font-size: 30px;");

// Callback example
console.clear();

const MainFunction = (word, callback) => {
  const startWord = "My word is ";
  callback(startWord, word);
};

const fullWord = (start, end) => {
  console.log(start + end);
};

MainFunction("I hate PHP", fullWord);

// Cube function
const cube = (n) => n * n * n;

const result = cube(19);
console.log(result / 2);

// length of parameters
const test = (a, b, c, d, e, f, g) => {};
console.log(test.length); // 7

// arguments — not recommended in modern projects, use ...args instead!
function argTest() {
  console.log(arguments);
}

argTest(1, 2, "HI", 15, "World");

// Using rest operator instead
function argTest2(...args) {
  console.log(args);
}

argTest2(1, 2, "HI", 15, "World");



// 14. Generators — used for creating iterators
function* generatorFunc() {
  yield 1;
  yield 2;
  yield 3;
  yield 4;
  yield 5;
}

const generator = generatorFunc();
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());

// Simple error functions
function sayError() {
  alert("Some error occurred!");
}

function showError(message) {
  alert("Error: " + message + " occurred!");
}
showError("Out of memory");

// Password checker function
function checkPassword(pass) {
  const formattedPass = pass.toLowerCase();

  if (
    formattedPass === "step" ||
    formattedPass === "web" ||
    formattedPass === "javascript"
  ) {
    return true;
  } else {
    return false;
  }
}

const checkResult = checkPassword("step"); // true
const checkResult2 = checkPassword("qwe"); // false
console.log(checkResult, checkResult2);

// confirm() always returns boolean
// confirm("Continue"); // true or false

// prompt() always returns string
// let age = prompt("Age");
// console.log(age);

// Converting string to number
var a = "42";
var b = Number(a); // 42

// Numeric operations
var amount = 99.99;
amount = amount * 2; // 199.98
console.log(amount);

// Converting number to string
amount = "$" + String(amount);
console.log(amount);
