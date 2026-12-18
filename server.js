//Imports
//  Sean John M Garcia
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { timeStamp } = require("node:console");
const app = express();
const PORT = process.env.PORT || 3000;
const itemRoutes = require("./src/routes/itemRoutes");

app.use(cors());
app.use(express.json());

//Health check
app.get('/api/health', (req, res) =>{
    res.status(200).json({
        status: "OK",
        message: "SIA GARCIA MIDDLEWARE OPERATIONAL",
        timeStamp: new Date().toISOString(),
    });
});

app.use("/api/items", itemRoutes);

app.listen(PORT, () => {
    console.log(`Garcia's Server is running in Port ${PORT}`)
});

