const express = require("express");
const app = express();
const mongoose = require("mongoose");
const ejs = require("ejs");
const listing = require("./models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/Stayora";
main().then(() => {
    console.log("Connected to DB");
})
.catch((err) => {
    console.log(err);
})
async function main(){
    mongoose.connect(MONGO_URL);
}


app.get("/", (req,res) => {
    res.send("Hi, I am Root");
}); 

app.get("/testListings", async (req, res) => {
    let sampleListing = new listing({
        title: "My Home",
        description: "Near Pune-Mumbai ExpressWay",
        price: 2400,
        location: "Pune",
        country: "India",
    });

    await sampleListing.save();
    console.log("Sample was saved");
    res.send("Successful");
});

app.listen(8000, () => {
    console.log("Server is running on PORT-8000");
});