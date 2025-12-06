import expres from 'express';
const app = expres();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hey dev!');
});

app.get('/page:id', (req, res) => {
    res.send(`this is ${req.params.id} page`);
});

app.listen(port, () => {
    console.log(`listening on port ${port}`);
});