## hoisting - 
We can access variables declared with var before their declaration.
It does not throw an error because of hoisting.
But the value will be undefined, because only the declaration is hoisted, not the initialization.

Hoisting means JavaScript moves declarations to the top of the containing scope during the compilation phase.
So the code behaves as if var declarations and normal function declarations are at the top.

Hoisting works fully for:

var declarations
function declarations (you can call them before they appear)

✔️ These can be accessed before declaration without an error.
let and const are also hoisted, but they are NOT initialized during hoisting.
Instead, they stay in the Temporal Dead Zone (TDZ) until their actual line of declaration runs.

Temporal Dead Zone (TDZ) means:

The time between the start of the block scope and the moment the variable (let or const) is declared.

During this period, if you try to access the variable, you get a ReferenceError.

so in memory allocation before executing the first line all the variable declaration with var are getting hoisted with the undefined value and normal function stored in memory so that's why before initializtion access the variable and invoke the function

-- var and function declarations are hoisted:
var declarations are hoisted and initialized to undefined. You can access them before the line of declaration, but you’ll get undefined until the assignment runs.
Function declarations are hoisted with their full function body. You can call them before their appearance in code.

-- let and const are also hoisted, but not initialized.
They live in the Temporal Dead Zone (TDZ) from the start of their scope until their declaration line executes. Accessing them before that → ReferenceError.

-- Function expressions (including arrow functions) behave like variables:

If declared with var, the binding is hoisted and initialized to undefined, but the function value is not. Calling it before the assignment → TypeError (because you’re calling undefined).
If declared with let or const, the binding is hoisted but uninitialized (TDZ). Accessing/calling before declaration → ReferenceError.


var foo = function(){console.log("i am function expression")}

but in case of normal function we can call it before declaration it takes the function as it is

1) var hoisting
console.log(a); // undefined (hoisted + initialized)
var a = 10;
console.log(a); // 10

2) Function declaration hoisting
sayHi(); // ✅ works: "Hi"
function sayHi() {
  console.log("Hi");
}
3) Function expression with var
console.log(typeof foo); // "undefined"

foo(); // ❌ TypeError: foo is not a function (it's undefined at this point)

var foo = function () { console.log("I am a function expression"); };
foo(); // ✅ works after assignment

4) Function expression with let or const

bar(); // ❌ ReferenceError (TDZ)

const bar = () => console.log("Arrow function as const");
bar(); // ✅ works after declaration

## clouser - 
✔️ Closures
A closure happens when an inner function remembers and accesses variables from its outer function, even after the outer function has returned.

The inner function can access:
outer function variables
outer function parameters
even after the outer function is done executing

This is because the inner function carries a backpack (closure) that stores references to those variables.

A closure is created at the time of the inner function creation, and it gives the inner function access to the outer function’s scope

example
function outer() {
  let count = 0; // outer variable

  function inner() {
    console.log(count); // inner can still access count
  }

  return inner;
}

const fn = outer();
fn(); // 0 — closure still remembers 'count'

✔️ Lexical Scope
Lexical scope means:

The scope of a variable is determined by where it is written in the code, not where it is called from.
Inner functions can use variables from outer scopes.
Outer scopes cannot access inner scope variables.


function a() {
  let x = 10;

  function b() {
    console.log(x); // inner can access outer
  }

  b();
}

a();
console.log(x); // ❌ Error — cannot access variable outside its scope

-- lexical scope -  varaible are used within the function not outside the function

## Shallow Copy vs Deep Copy

Shallow copy means only the main object is copied, but any nested objects or inner values still point to the same memory location. Because the inner objects are shared, changing them in the copied object will also change them in the original. This happens because objects in JavaScript are stored in the heap, and shallow copying only copies the reference, not the actual nested data.

Deep copy means both the main object and all nested objects get their own new memory references. Nothing is shared. Any changes made to the deep copy do not affect the original object, even if it has deeply nested structures.

-
## ⭐ Shallow Copy
A shallow copy creates a new object, but it does not create new copies of nested objects.
It only copies the top‑level properties, and any nested objects are copied by reference.
That means both the original and the shallow copy share the same memory location for nested objects, so changing a nested value in the copy will also change it in the original.

One line to remember:
Shallow copy = new outer object, shared inner objects.

## ⭐ Deep Copy
A deep copy creates a completely independent clone of the entire object, including all nested objects.
Each level gets its own memory reference, so modifying the deep copy does not affect the original object at all.
;
One line to remember:
Deep copy = new outer object + new inner objects (fully independent).

## Why do we need deep copy?
Because with a shallow copy, nested objects still share memory.
Changing the nested part in one object also changes the other.
Deep copy solves this by cloning EVERYTHING.

“A deep copy creates a completely independent clone of an object. Unlike a shallow copy, which only copies the first layer and keeps nested objects shared by reference, a deep copy duplicates every nested object into new memory. That’s why modifying a deep copy never affects the original.”

##  structuredClone()
structuredClone() is a built‑in JavaScript function used to create a deep copy of an object.
It clones everything inside the object — including nested objects — and returns a completely independent copy.

## ⭐ Why is structuredClone() important?
Because older methods (like JSON.parse(JSON.stringify(obj))) have many limitations:

❌ Can’t handle Dates
❌ Can’t clone functions
❌ Can’t clone Maps / Sets
❌ Breaks when value is undefined
❌ Fails for circular references

structuredClone() solves all of this, and it works with:
✓ Objects
✓ Arrays
✓ Dates
✓ Maps
✓ Sets
✓ RegExps
✓ Typed arrays
✓ Even objects with circular references!


