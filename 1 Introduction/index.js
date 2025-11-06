// Js at the beginning of HTML if Library
// Js at the end before Body usually

// script src="./index.js"

 // Numbers and Math
    // ------------------------
    const number1 = 50;
    const number2 = 25;

    const result = number1 / number2;
    console.log(result); // 2

    console.log(3 + 7);
    console.log(15 / 9);
    console.log(5 * 7);
    console.log(5 ** 7); // exponentiation
    console.log(5 - 5 - 5);
    console.log(257 % 13); // remainder

    // ------------------------
    // Strings
    // ------------------------
    const string1 = "Hello";
    const string2 = "World";

    const resultString = `${string1} ${string2}`;
    console.log(resultString);

    const myInfo = `
Name: Lina
Surname: Mykh
Age: 36
`;
    console.log(myInfo);

    const str1 = "HTML";
    const str2 = "CSS";
    const str3 = "JS";

    console.log(`Technologies I know: ${str1}, ${str2}, ${str3}`);

    // ------------------------
    // Arrays and Objects
    // ------------------------
    const cars = ["BMW I8", "Opera Astra", "Volkswagen Polo"];
    console.log(cars);

    const card = {
      title: "HTML Guide",
      description: "Hypertext Markup Language"
    };
    console.log(card);

    // ------------------------
    // Boolean Logic
    // ------------------------
    const test1 = true;
    const test2 = false;

    if (test1 && test2) {
      console.log("Both are true");
    } else if (test1 || test2) {
      console.log("One of them is true");
    }

    console.log(!test1); // false
    console.log(!test2); // true

    // ------------------------
    // Nullish coalescing
    // ------------------------
    let user; // undefined
    let name = "Alice";

    console.log(user ?? "Default");
    console.log(name ?? "Another name");

    // ------------------------
    // DOM Manipulation
    // ------------------------
    const calcLog = document.getElementById("CalcLog");
    calcLog.textContent = `${number1} / ${number2} = ${result}`;

    // ------------------------
    // Optional: User input comparison
    // ------------------------
    // Uncomment this block to enable prompt-based comparison

    
    const userNumber1 = +prompt("Input first number");
    const userNumber2 = +prompt("Input second number");

    if (isNaN(userNumber1) || isNaN(userNumber2)) {
      alert("Please enter valid numbers!");
    } else {
      const operator = prompt("Enter operator: >, <, >=, <=, ==");
      let comparisonResult;

      switch(operator) {
        case '>': comparisonResult = userNumber1 > userNumber2; break;
        case '<': comparisonResult = userNumber1 < userNumber2; break;
        case '>=': comparisonResult = userNumber1 >= userNumber2; break;
        case '<=': comparisonResult = userNumber1 <= userNumber2; break;
        case '==': comparisonResult = userNumber1 == userNumber2; break;
        default: alert("Invalid operator!"); break;
      }

      if (comparisonResult !== undefined) {
        alert(comparisonResult ? "True" : "False");
      }
    }
   