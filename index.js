const express = require("express");
const app = express();
const data = require("./db/db");
const User = require("./models/users");
data.connect();

// Parse incoming JSON and HTML form request bodies before routes access req.body.
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  return res.json({
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    address: {
      street: "Kulas Light",
      suite: "Apt. 556",
      city: "Gwenborough",
      zipcode: "92998-3874",
      geo: {
        lat: "-37.3159",
        lng: "81.1496",
      },
    },
    phone: "1-770-736-8031 x56442",
    website: "hildegard.org",
    company: {
      name: "Romaguera-Crona",
      catchPhrase: "Multi-layered client-server neural-net",
      bs: "harness real-time e-markets",
    },
  });
});
app.get("/userDetails", async (req, res) => {
  try {
    const details = await User.find({});
    return res.status(200).json({
      success: true,
      data: details,
    });
  } catch (e) {
    return res.status(404).json({
      success: false,
      message: "Error",
    });
  }
});
app.post("/createUser", async (req, res) => {
  try {
    const { email, name, age } = req.body;
    if (!email || !name || !age) {
      return res.status(400).json({
        success: false,
        message: "some data is missing",
      });
    }
    const insertData = await User.insertOne({
      email: email,
      name: name,
      age: age,
    });
    return res.status(201).json({
      success: true,
      message: "User is created",
    });
  } catch (e) {
    console.log("Error:", e);
    return res.status(404).json({
      success: false,
      message: e,
    });
  }
});
app.listen(29000, async () => {
  console.log("APP is running");
});
