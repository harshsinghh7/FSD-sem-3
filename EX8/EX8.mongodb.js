/* global use, db */

// 1. Select the studentDB database
use("studentDB");

// 2. Insert five student records
db.students.insertMany([
  { name: "Aarav", age: 19, course: "B.Tech CSE", city: "Ghaziabad" },
  { name: "Diya",  age: 21, course: "B.Tech IT",  city: "Noida" },
  { name: "Kabir", age: 22, course: "BCA",        city: "Delhi" },
  { name: "Meera", age: 20, course: "B.Tech CSE", city: "Meerut" },
  { name: "Rohan", age: 23, course: "BCA",        city: "Ghaziabad" }
]);
