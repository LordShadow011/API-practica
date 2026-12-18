const expres = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = expres();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(expres.json());
// iniciar servidor
app.get("/", (req, res) => {
  res.json({ message: "API activa" });
});
app.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:" + PORT);
});
