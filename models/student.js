const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String,
    email: String,
    marks: Number
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;