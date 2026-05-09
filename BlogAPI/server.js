const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());


// ROUTES
app.use("/api/users", require("./routes/userRoutes"));

app.use("/api/posts", require("./routes/postRoutes"));

app.use("/api/comments", require("./routes/commentRoutes"));


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
});