const express = require('express');
const app = express();
const port = 3000;

// middleware
app.use(express.static(__dirname + '/public'));

app.get('/', (req, res) => {
  res.send('Server is running on Express!');
});


app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/main.html');
});

app.post('/post', (req, res) => {
  const { weight, height } = req.body;
  const bmi = weight / (height * height);
  res.json({ bmi });
})



app.listen(port, () => {
  console.log(`Server running: http://localhost:${port}`);
});
