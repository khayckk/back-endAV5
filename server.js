const express = require('express');
const app = express();
const porta = 8080;

app.use(express.json());

app.get('/temperatura/:f', (req, res) => {
    const f  = parseFloat(req.params.f) ;
    
    const celsius = (f - 32) / 1.8;

    res.status(200).json({
        celsius: celsius,
        fahrenheit: f
    });
});

app.get('/somar', (req, res) => {
    const { num1, num2 } = req.query;

    const numero1 = Number(num1);
    const numero2 = Number(num2);

    const resultadoSoma = numero1 + numero2;
    
    res.status(200).json({
        resultado: resultadoSoma
    });
});

app.listen(porta, ()=>{
  console.log(`📡 Radando com sucesso ${porta}...`);
});