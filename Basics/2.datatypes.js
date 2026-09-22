// there are 2 main types of data types in javascript, Primitives and non-primitives

// 1.Primitives: are immutable data types, they are stored in stack memory and are passed by value. There are 7 primitive data types in javascript

// 1.1 Number: represents both integer and floating point numbers. Example: 42, 3.14
let number=42;
console.log(number);
console.log(typeof number);

// 1.2 String: represents a sequence of characters. Example: "Hello, World!"
let string="Hello, World!";
console.log(string);
console.log(typeof string); 

// 1.3 Boolean: represents a logical entity and can have two values: true or false
let boolean=true;
console.log(boolean);
console.log(typeof boolean);

// 1.4 Undefined: represents a variable that has been declared but has not yet been assigned a value
// name;
// console.log(name);

// 1.5 Null: represents the intentional absence of any object value
let nullValue=null;
console.log(nullValue);
console.log(typeof nullValue); // returns object, this is a known bug in javascript

// 1.6 Symbol: represents a unique and immutable primitive value and may be used as the key of an object property
 let symbol=Symbol('description');  
 console.log(symbol);
 console.log(typeof symbol);

// 1.7 BigInt: represents whole numbers larger than 2^53 - 1
let bigInt=9007199254740991n;
console.log(bigInt);
console.log(typeof bigInt);