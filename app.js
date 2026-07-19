const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');
const Student = require('./models/student');

const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// const student = new Student({
//     name: 'Nil',
//     age: 20,
//     course: 'ECE',
//     email: 'nil@example.com',
//     marks: 88
// });

// student.save().then((s) => console.log(s));


// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

// Test route
app.get('/', (req, res) => {
  res.send('Student Manager is running');
});

app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.render('index', { students });
});

app.get('/students/new', (req, res) => {
    res.render('new');
});

app.post('/students', async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.redirect('/students');
});

app.get('/students/:id', async (req, res) => {
    const student = await Student.findById(req.params.id);
    res.render('show', { student });
});

app.get('/students/:id/edit', async (req, res) => {
    const student = await Student.findById(req.params.id);
    res.render('edit', { student });
});

app.put('/students/:id', async (req, res) => {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/students');
});

app.delete('/students/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/students');
});



// Start server
app.listen(3000, () => {
  console.log('Server running on port 3000');
});