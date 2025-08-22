const express = require('express');
const app = express();
const path = require('path');;
const userModel = require('./models/user');

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
    res.render('index');
});

app.get('/read', async (req, res) => {
    let allUsers = await userModel.find();
    res.render('read', { allUsers });
});

app.post('/create', async (req, res) => {
  let { image, email, name } = req.body;

  try {
    let createdUser = await userModel.create({
      image,
      email,
      name,
    });
   
    res.status(201).render("index", { success: "Data Inserted Successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error creating user');
  }
});

app.get('/delete/:id', async (req, res) => {
    let userId = req.params.id; 
    await userModel.findOneAndDelete({ _id: userId });
    res.redirect('/read');
});

app.get('/edit/:id', async (req, res) => {
  let user = await userModel.findOne({ _id: req.params.id });
  res.render('edit', { user });
});

app.post('/update/:id', async (req, res) => {
  let { image, email, name } = req.body;
  let userId = req.params.id;
  let user = await userModel.findOneAndUpdate(
    { _id: userId },
    { image, email, name },
    { new: true } // Return the updated document
  );
  res.redirect('/read');
});

app.listen(3000);