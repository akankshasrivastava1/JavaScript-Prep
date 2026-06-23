var EmployeeObj = {
  name: 'aaa',             // primitive (string)
  id: 23,                  // primitive (number)
  salary: 23044,           // primitive (number)
  address: {               // object (non-primitive)
    parmanentAddress: 'Nashik',
    currentAddress: 'Pune'
  } 
};

// sets a new primitive value on the original object.
// This does not change shallow.name (which remains the earlier copied value "aaa").
// If you only console.log(EmployeeObj), you’ll of course see name: 'bbb'—because you just changed it on the original.

deep.address.currentAddress = "Banglore";
console.log(deep);


var shallow = {...EmployeeObj}; // ← shallow copy
var deep = structuredClone(EmployeeObj);
 
shallow.address.currentAddress = "Hyderabad";  // ← mutate nested object property (shared!)
console.log("Shallow Copy for nested Object of copied:",shallow.address.currentAddress); // Hyderabad
console.log("Shallow Copy for nested Object of origninal:", EmployeeObj.address.currentAddress); //Hyderabad

deep.address.currentAddress = "Banglore";
console.log("Deep Copy for nested Object of copied:", deep.address.currentAddress); //Banglore
console.log("Deep Copy for nested Object of original:", EmployeeObj.address.currentAddress);//Hyderabad

deep.name = "bbb";
console.log("Deep Copy for string primative of copied:",deep.name) // bbb
console.log("Deep Copy for string primative of copied:",EmployeeObj.name); // aaa

shallow.name = "ccc";
console.log("Shallow Copy for string primative of copied:", shallow.name); // ccc
console.log("Shallow Copy for string primative of copied:", EmployeeObj.name) //aaa

