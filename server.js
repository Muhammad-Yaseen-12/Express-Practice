import express from 'express';
import router from './routes/index.js';
const app = express();
const PORT = 3000;
app.use(express.json());

// let middaleware1 = (req, res, next) => {
//     console.log('Middaleware function executed');
//     res.status(201).json({ message: 'Response from middleware1', data: req.body });
// }

// app.use(middaleware1);
// app.post('/', (req, res) => {
//     console.log("Get Request");

//     res.send('Hello, World!');
// });


app.use('/api', router);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});