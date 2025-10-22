const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5123;

app.use(express.json());

// instruction: setup cors
app.use(cors());
// instruction: setup MongoDB Connection
async function connectToMongoDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/event");
    console.log("MongoDB is connected");
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
  }
}
connectToMongoDB();
// instruction: setup routes
app.use("/events", require("./routes/event"));
app.use("/organizers", require("./routes/organizer"));
app.use("/registrations", require("./routes/registration"));


app.get("/", (req, res) => {
    res.send("Good luck with the exam!");
});

// Server listening
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
