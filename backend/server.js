require("dotenv").config();
const express = require("express");
const connectToDb = require('./database/db')
const app = express();
const cors = require("cors");

// connect to database
connectToDb()

// TODO:middleware
app.use(express.json( {limit: '50mb'}))

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use("/uploads", express.static("uploads"));

app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.timeout = 600000;
//TODO: Routes

app.use("/auth", require("./routes/authRoute"));
app.use("/", require("./routes/courseRoute"));
app.use("/users", require("./routes/userRoute"));
// app.use("/profile", require("./routes/profileRoute"));
app.use("/", require("./routes/enrollRoute"));
app.use("/", require("./routes/sectionRoute"));


//TODO: Deploy:

if (process.env.NODE_ENV == "production") {
  app.use(express.static("client/build"));
  const path = require("path");
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "client", "build", "index.html"));
  });
}

//TODO: Database and server created

const PORT =  5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  // connectToDb();
});
