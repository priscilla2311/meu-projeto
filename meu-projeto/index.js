const express = require("express");
const app = express();
const port = 3000;

// Endpoint para converter decimal para binário
app.get("/to-binary/:decimal", (req, res) => {
  const decimal = parseInt(req.params.decimal, 10);

  if (isNaN(decimal)) {
    return res.status(400).json({ error: "Número decimal inválido" });
  }

  const binary = decimal.toString(2);
  res.json({ decimal, binary });
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
