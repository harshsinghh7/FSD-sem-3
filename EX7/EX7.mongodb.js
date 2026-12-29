/* global use, db */
const database = "collegeDB";
const collection = "students";

// Database select aur collection create
use(database);
db.createCollection(collection);
