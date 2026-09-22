## 1. 50 JavaScript variable questions
**Beginner — 1 to 30**
What is a variable in JavaScript?
Which keyword can create a variable that can be reassigned?
Which keyword is used for a value that should not be reassigned?
Write a let variable named age with value 25.
Write a const variable named country with value "India".
Write a var variable named name with value "Rajat".
Can a let variable be reassigned?
Can a const variable be reassigned?
Can a var variable be reassigned?
What is the value of x after let x = 10; x = 20;?
What happens when you try to reassign a const variable?
Can let be declared twice in the same scope?
Can const be declared twice in the same scope?
Can var be declared twice in the same scope?
Which keyword is generally preferred instead of var?
What is the value of name in let name = "Rajat";?
What data type is "Hello"?
What data type is 25?
What data type is true?
Can a variable store a string?
Can a variable store a number?
Can a variable store a boolean?
What does reassignment mean?
What does declaration mean?
What does initialization mean?
Write a variable city containing "Bengaluru".
Write a variable salary containing 30000.
Write a variable isWorking containing true.
Which keyword should you use for a changing score?
Which keyword should you use for a fixed birth year?
Beginner+ — 31 to 60
What is printed by let x = 10; console.log(x);?
What is printed by let x = 10; x = 15; console.log(x);?
What is printed by var x = 5; x = 8; console.log(x);?
What happens with const x = 5; x = 8;?
What is the final value of x in let x = 5; x = 10; x = 15;?
What is the final value of name in let name = "A"; name = "B";?
Can let be declared without immediately assigning a value?
Can const be declared without immediately assigning a value?
What happens with const x;?
What is the initial value of let x;?
What is the value of an uninitialized let variable?
Can a var variable be declared without a value?
What is the value of var x;?
What happens when you declare let age = 20; let age = 30;?
What happens when you declare const age = 20; const age = 30;?
What happens when you declare var age = 20; var age = 30;?
Which keyword allows redeclaration in the same scope?
Which keywords do not normally allow redeclaration in the same scope?
What does console.log() do with a variable?
Can a variable name contain numbers?
Can a variable name start with a number?
Can a variable name contain _?
Can a variable name contain $?
Is let userName a valid variable name?
Is let 1name a valid variable name?
Is let user_name a valid variable name?
Is let $price a valid variable name?
Are JavaScript variable names case-sensitive?
Are age and Age different variables?
Should variable names normally describe the stored value?
Intermediate — 61 to 90
What is block scope?
Which keywords are block-scoped?
Is var block-scoped?
What happens here: { let x = 10; } console.log(x);?
What happens here: { const x = 10; } console.log(x);?
What happens here: { var x = 10; } console.log(x);?
Can a let variable inside a block have the same name as an outside variable?
What is the value of x here: let x = 10; { let x = 20; }?
What is the value of the inner x in let x = 10; { let x = 20; }?
What is the value of the outer x after the block ends?
Can const also have a separate variable with the same name inside another block?
What happens when var is declared inside a block?
Which keyword ignores normal block boundaries?
Why can var sometimes cause unexpected variable behavior?
What is variable scope?
What is global scope?
What is local/block scope?
Can an inner block access an outer let variable?
Can an outer scope directly access an inner let variable?
Can an inner block access an outer const variable?
What happens if you try to access a let variable before its declaration?
What is the Temporal Dead Zone?
Which keywords have a Temporal Dead Zone?
Does var have the same Temporal Dead Zone behavior as let?
What happens with console.log(x); let x = 10;?
What happens with console.log(x); const x = 10;?
What happens with console.log(x); var x = 10;?
What is hoisting?
Which keyword is traditionally associated with hoisting that results in undefined before assignment?
Should you normally rely on var hoisting?
Intermediate+ — 91 to 110
What is the difference between declaration and assignment?
What is the difference between reassignment and redeclaration?
Can let be reassigned after declaration?
Can let be redeclared in the same scope?
Can const be reassigned?
Can const be redeclared in the same scope?
Can var be reassigned?
Can var be redeclared in the same scope?
Which keyword is safest for a value that should never be reassigned?
Which keyword is useful when a value needs to change?
Why is const preferred when reassignment is unnecessary?
Why is let preferred over var in modern JavaScript?
What happens when let x = 10; { let x = 20; }?
What happens when var x = 10; { var x = 20; }?
What happens when const x = 10; { const x = 20; }?
What is shadowing in variables?
Can let shadow an outer variable?
Can const shadow an outer variable?
Can var participate in block-level shadowing in the same way as let?
Why is block scope useful?
Advanced — 111 to 120
What happens when a let variable is accessed before initialization?
What happens when a const variable is accessed before initialization?
What happens when a var variable is accessed before its declaration?
Why does let provide safer scoping than var?
Why does const help prevent accidental reassignment?
What is the difference between const and immutability?
Can a const variable containing an object have its properties changed?
Can a const variable containing an array have its elements changed?
Does const mean the stored value can never change internally?
In modern JavaScript, when should you choose const, let, and var?