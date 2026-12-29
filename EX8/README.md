# Experiment 8: MongoDB CRUD Operations

## Aim
To perform insert, read, update, and delete operations on the `studentDB.students` collection using MongoDB.

## Software / Requirements
- MongoDB Server and MongoDB Shell (`mongosh`), or MongoDB Compass
- A running local MongoDB service

## Procedure (`mongosh`)

1. Select the database:
   ```js
   use studentDB
   ```

2. Insert five student records:
   ```js
   db.students.insertMany([
     { name: "Aarav", age: 19, course: "B.Tech CSE", city: "Ghaziabad" },
     { name: "Diya",  age: 21, course: "B.Tech IT",  city: "Noida" },
     { name: "Kabir", age: 22, course: "BCA",        city: "Delhi" },
     { name: "Meera", age: 20, course: "B.Tech CSE", city: "Meerut" },
     { name: "Rohan", age: 23, course: "BCA",        city: "Ghaziabad" }
   ])
   ```

3. Display all student records:
   ```js
   db.students.find()
   ```

4. Find students older than 20 years:
   ```js
   db.students.find({ age: { $gt: 20 } })
   ```

5. Update Diya's age to 22 using `$set`:
   ```js
   db.students.updateOne(
     { name: "Diya" },
     { $set: { age: 22 } }
   )
   ```

6. Delete the record for Meera:
   ```js
   db.students.deleteOne({ name: "Meera" })
   ```

7. Verify the final collection contents:
   ```js
   db.students.find()
   ```

## Script
See [EX8.mongodb.js](./EX8.mongodb.js).
