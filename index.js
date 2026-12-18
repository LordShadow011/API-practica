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
  console.log(
    "falla si no lo lees este mensaje \ncomo si lo leiste  ahi te va el local host\nhttp://localhost:" + PORT,
  );
});
