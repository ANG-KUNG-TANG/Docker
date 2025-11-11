const express = require('express');
const app = express()

app.get('/', (req,res) =>{
    res.send('Welcome to my aswom app!\n I am happy to meet with you buddy!!!!');
});

app.listen(3000, function(){
    console.log('app listening on port 3000')
});