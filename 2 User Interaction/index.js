// ===== Lesson: User Interaction, Conditions, and Loops =====

// 1️⃣ Input and ternary operator
const num1 = "5";
const num2 = 5;

+prompt("Input number") < num2 ? alert("Less") : alert("Greater");

const userNum = +prompt("Input number");
userNum < num2
  ? alert("Less")
  : userNum === num2
  ? alert("Equal")
  : alert("Greater");

// ============================================================
// 2️⃣ Switch: network protocols

const protocol = prompt("Input protocol");

if (protocol) {
  const upperProtocol = protocol.toUpperCase(); // "ab" -> "AB"

  switch (upperProtocol) {
    case "HTTP":
      alert("Hypertext Transfer Protocol");
      break;
    case "HTTPS":
      alert("Hypertext Transfer Protocol Secure");
      break;
    case "FTP":
      alert("File Transfer Protocol");
      break;
    default:
      alert("Unsupported protocol!");
  }
} else {
  alert("Canceled input!");
}

// ============================================================
// 3️⃣ Switch: working with numbers

let strResult = "";
const num3 = prompt("Input number");

switch (num3) {
  case "1":
    strResult += 1;
    break;
  case "2":
    strResult += 2;
    break;
  case "3":
    strResult += 3;
    break;
  case "4":
    strResult += 4;
    break;
  case "5":
    strResult += 5;
    break;
  default:
    alert("Unsupported number");
}

if (strResult) alert(`Result: ${strResult}`);

// ============================================================
// 4️⃣ For loop

console.log("For loop example:");
for (let i = 0; i < 6; i++) {
  console.log(i);
}

// Explanation:
// i++ increases the value of i by 1 on each iteration

// ============================================================
// 5️⃣ Arrays

const technologies = ["HTML", "CSS", "JS", "React", "Node.js"];

console.log("Array length:", technologies.length);
console.log("Third element:", technologies[3]);

// Add elements to the page
const container = document.createElement("div");
for (let i = 0; i < technologies.length; i++) {
  container.innerHTML += `<p>${technologies[i]}</p>`;
}
document.body.append(container);

// ============================================================
// 6️⃣ Objects

const student = {
  name: "Vlad Vladov",
  age: 35,
  it: "Full Stack",
};

// Print keys and values
for (let key in student) {
  console.log(`${key} - ${student[key]}`);
}

// Object.values() — returns an array of values
const studentInfo = Object.values(student);
console.log("Student info:", studentInfo);

for (let i = 0; i < studentInfo.length; i++) {
  console.log(studentInfo[i]);
}

// ============================================================
// 7️⃣ While and do...while loops

let q = 1;
console.log("While loop:");
while (q <= 10) {
  console.log(q);
  q++;
}

// Example with user input
let answer;
while (answer?.toLowerCase() !== "yes") {
  answer = prompt("Type 'yes' if the Moon orbits the Earth");
}

// do...while executes at least once before checking the condition
let d = 0;
console.log("Do...while loop:");
do {
  console.log(d);
  d++;
} while (d < 5);

// ============================================================
// 8️⃣ Even numbers example

const N = +prompt("Input number");
for (let i = 2; i <= N; i++) {
  if (i % 2 === 0) {
    console.log(i); // print even numbers
  }
}

alert("✅ Script finished successfully!");
