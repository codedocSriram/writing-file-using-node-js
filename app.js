const express = require("express");
const productRouter = require("./routes/productRouter");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("./views"));

app.use("/api", productRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log("Server is running in PORT ", PORT);
});
