const express = require('express'); 
const app = express();
const PORT = 3000;

// middleware to parse JSON bodies
app.use(express.json());

let items = [
{id: 1, name: 'Item 1', desc: '1st item'}, 
{id: 2, name: 'Item 2', desc: '2nd item'} 
];

// 1st CRUD Operation - GET 
app.get('/items', (req, res) => {
res.json(items);
});

// GET items by id
app.get('/items/:id', (req, res) => {
const item = items.find(i => i.id === parseInt(req.params.id));
if (!item) return res.status(404).json({message: 'Items not found'});
res.json(item);
});

// 2nd CRUD Operation - POST 
app.post('/items', (req, res) => {
const newItem = {
     id: items.length + 1,
     name: req.body.name,
     desc: req.body.desc
};

   items.push(newItem);
   res.status(201).json(newItem);cd
});

// 3rd CRUD Operation - PUT (Update) = update items by ids
app.put('/items/:id', (req, res) => {
const item = items.find(i => i.id === parseInt(req.params.id));
if (!item) return res.status(404).json({message: 'Items not found'});

item.name = req.body.name || item.name;
item.desc = req.body.desc || item.desc;

res.json(item);
});


// Last CRUD Operation - DELETE
app.delete('/items/:id', (req, res) => {
items = items.filter(i => i.id !== parseInt(req.params.id));
res.json({message: 'Items deleted sucessfully'});
});

// server start
app.listen(PORT, ()=> 
console.log(`server running on http://localhost:${PORT}`)
);
