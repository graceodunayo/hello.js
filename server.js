const express = require('express')
const app = express();
app.use(express.json());
    

app.get('/', (req, res) => res.send('My Week 2 API!'));

app.post('/register', (req, res) => {
    const {name, email} = req.body; // Request Body)
    if(!name || !email) return res.status(400).json({ error: 'Missing fields' });
    res.status(201).jason({ message: `Rgistered:  ${name} (${email})` });
});
    
app.get('/users', (req, res) => {
    res.json({ id: req.params.id, name: 'Grace' });
});


app.listen(3000, () => console.log(`API live on port 3000`));