// ## 1. 50 JavaScript variable questions
// **Beginner — 1 to 30**
// 1. What is a variable in JavaScript?
// variable is a named storage for data in JavaScript that can hold different types of values, such as numbers, strings, booleans, objects, etc. It allows you to store and manipulate data in your programs.

// 2. Which keyword can create a variable that can be reassigned?
//  let and var can create variables that can be reassigned.


// 3. Which keyword is used for a value that should not be reassigned?
//  const keyword is used for a value that should not be reassigned.

//4. Write a let variable named age with value 25.
let age = 25;
console.log(age);

//5. Write a const variable named country with value "India".
 const country ="India";
 console.log(country);

// 6. Write a var variable named name with value "Rajat".
// var name = "Rajat";
// console.log(name);

// Can a let variable be reassigned?
// yes, a let variable can be reassigned to a new value after its initial declaration. For example:
// let x = 10;
// x = 20;
// console.log(x) // This is valid and x now holds the value 20.

// Can a const variable be reassigned?
//  No, a const variable cannot be reassigned after its initial declaration. Once a value is assigned to a const variable, it cannot be changed. For example:
// const y = 30;
// // y = 40;
// console.log(y) // This will result in an error because y is a const variable and cannot be reassigned.

// Can a var variable be reassigned?
//  yes var variables can be reassigned. For example:
// var z = 50;
// z = 60;
// console.log(z) // This is valid and z now holds the value 60.

// What is the value of x after let x = 10; x = 20;?
let x = 10;
x = 20;
console.log(x); // The value of x is 20 after reassignment.

// What happens when you try to reassign a const variable?
//  When you try to reassign a const variable, it will result in a TypeError. For example:
// const a = 5;
// a = 10; // This will throw an error because a is a const variable and cannot be reassigned.

// Can let be declared twice in the same scope?
//  No, let cannot be declared twice in the same scope. If you try to declare a let variable with the same name in the same scope, it will result in a SyntaxError. For example:
// let b = 15;
// let b = 25; // This will throw an error because b is already declared in the same scope.

// Can const be declared twice in the same scope?
//  No, const cannot be declared twice in the same scope. If you try to declare a const variable with the same name in the same scope, it will result in a SyntaxError. For example:
// const c = 30;
// const c = 40; // This will throw an error because c is already declared in the same scope.

// Can var be declared twice in the same scope?
//  Yes, var can be declared twice in the same scope. If you declare a var variable with the same name in the same scope, it will not throw an error, and the second declaration will overwrite the first one. For example:
// var d = 50;
// var d = 60; // This is valid, and d now holds the value 60.
// console.log(d); // Output: 60

// Which keyword is generally preferred instead of var?
// let and const are generally preferred over var in modern JavaScript. This is because let and const provide block scope, which helps prevent issues related to variable hoisting and redeclaration that can occur with var. Additionally, const is useful for values that should not be reassigned, promoting immutability and making the code more predictable and easier to understand.

// What is the value of name in let name = "Rajat";?
let name = "Rajat";
console.log(name); // The value of name is "Rajat".

// What data type is "Hello"?
// The data type of "Hello" is a string. In JavaScript, strings are sequences of characters enclosed in single quotes (' '), double quotes (" "), or backticks (` `).

// What data type is 25?
// The data type of 25 is a number. In JavaScript, numbers can be integers or floating-point values and are used to represent numeric values in calculations and operations.

// What data type is true?
// The data type of true is a boolean. In JavaScript, booleans can have one of two values: true or false, and they are often used in conditional statements and logical operations to represent truthiness or falsiness.

// Can a variable store a string?
// Yes, a variable can store a string. In JavaScript, you can assign a string value to a variable using the let, const, or var keywords. For example:
// Can a variable store a number?
// Yes, a variable can store a number. In JavaScript, you can assign a numeric value to a variable using the let, const, or var keywords. For example: 
// Can a variable store a boolean?
//  yes, a variable can store a boolean value. In JavaScript, you can assign a boolean value (true or false) to a variable using the let, const, or var keywords.

// What does reassignment mean?
//  reassignment means changing the value of a variable after it has been initially assigned. For example, if you have a variable let x = 10; and later you do x = 20;, you are reassigning the value of x from 10 to 20. Reassignment is allowed for variables declared with let and var, but not for const variables, which cannot be reassigned after their initial assignment.
// What does declaration mean?
// What does initialization mean?
// Write a variable city containing "Bengaluru".
// Write a variable salary containing 30000.
// Write a variable isWorking containing true.
// Which keyword should you use for a changing score?
// Which keyword should you use for a fixed birth year?
// Beginner+ — 31 to 60
// What is printed by let x = 10; console.log(x);?
// What is printed by let x = 10; x = 15; console.log(x);?
// What is printed by var x = 5; x = 8; console.log(x);?
// What happens with const x = 5; x = 8;?
// What is the final value of x in let x = 5; x = 10; x = 15;?
// What is the final value of name in let name = "A"; name = "B";?
// Can let be declared without immediately assigning a value?
// Can const be declared without immediately assigning a value?
// What happens with const x;?
// What is the initial value of let x;?
// What is the value of an uninitialized let variable?
// Can a var variable be declared without a value?
// What is the value of var x;?
// What happens when you declare let age = 20; let age = 30;?
// What happens when you declare const age = 20; const age = 30;?
// What happens when you declare var age = 20; var age = 30;?
// Which keyword allows redeclaration in the same scope?
// Which keywords do not normally allow redeclaration in the same scope?
// What does console.log() do with a variable?
// Can a variable name contain numbers?
// Can a variable name start with a number?
// Can a variable name contain _?
// Can a variable name contain $?
// Is let userName a valid variable name?
// Is let 1name a valid variable name?
// Is let user_name a valid variable name?
// Is let $price a valid variable name?
// Are JavaScript variable names case-sensitive?
// Are age and Age different variables?
// Should variable names normally describe the stored value?
// Intermediate — 61 to 90
// What is block scope?
// Which keywords are block-scoped?
// Is var block-scoped?
// What happens here: { let x = 10; } console.log(x);?
// What happens here: { const x = 10; } console.log(x);?
// What happens here: { var x = 10; } console.log(x);?
// Can a let variable inside a block have the same name as an outside variable?
// What is the value of x here: let x = 10; { let x = 20; }?
// What is the value of the inner x in let x = 10; { let x = 20; }?
// What is the value of the outer x after the block ends?
// Can const also have a separate variable with the same name inside another block?
// What happens when var is declared inside a block?
// Which keyword ignores normal block boundaries?
// Why can var sometimes cause unexpected variable behavior?
// What is variable scope?
// What is global scope?
// What is local/block scope?
// Can an inner block access an outer let variable?
// Can an outer scope directly access an inner let variable?
// Can an inner block access an outer const variable?
// What happens if you try to access a let variable before its declaration?
// What is the Temporal Dead Zone?
// Which keywords have a Temporal Dead Zone?
// Does var have the same Temporal Dead Zone behavior as let?
// What happens with console.log(x); let x = 10;?
// What happens with console.log(x); const x = 10;?
// What happens with console.log(x); var x = 10;?
// What is hoisting?
// Which keyword is traditionally associated with hoisting that results in undefined before assignment?
// Should you normally rely on var hoisting?
// Intermediate+ — 91 to 110
// What is the difference between declaration and assignment?
// What is the difference between reassignment and redeclaration?
// Can let be reassigned after declaration?
// Can let be redeclared in the same scope?
// Can const be reassigned?
// Can const be redeclared in the same scope?
// Can var be reassigned?
// Can var be redeclared in the same scope?
// Which keyword is safest for a value that should never be reassigned?
// Which keyword is useful when a value needs to change?
// Why is const preferred when reassignment is unnecessary?
// Why is let preferred over var in modern JavaScript?
// What happens when let x = 10; { let x = 20; }?
// What happens when var x = 10; { var x = 20; }?
// What happens when const x = 10; { const x = 20; }?
// What is shadowing in variables?
// Can let shadow an outer variable?
// Can const shadow an outer variable?
// Can var participate in block-level shadowing in the same way as let?
// Why is block scope useful?
// Advanced — 111 to 120
// What happens when a let variable is accessed before initialization?
// What happens when a const variable is accessed before initialization?
// What happens when a var variable is accessed before its declaration?
// Why does let provide safer scoping than var?
// Why does const help prevent accidental reassignment?
// What is the difference between const and immutability?
// Can a const variable containing an object have its properties changed?
// Can a const variable containing an array have its elements changed?
// Does const mean the stored value can never change internally?
// In modern JavaScript, when should you choose const, let, and var?