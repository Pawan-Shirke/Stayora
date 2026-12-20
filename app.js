const express = require("express");
const app = express();
const mongoose = require("mongoose");
const ejs = require("ejs");
const listing = require("./models/listing.js");
const path = require("path")
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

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

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

//Show All listing Route
app.get("/Listings", async (req,res) => {
    const allListings = await listing.find({});
    res.render("listings/index.ejs", { allListings });
});

//New Listing Route
app.get("/listings/new", (req,res) => {
    res.render("listings/new.ejs")
})

//Show Listing Detail Route
app.get("/Listings/:id", async (req,res) => {
    let { id } = req.params;
    const showListing = await listing.findById(id);
    res.render("listings/show.ejs", {showListing} )
});

app.post("/listings", async (req,res) => {
    const newListing = new listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
});

// Edit exisitng Listing route
app.get("/Listings/:id/edit", async (req,res) =>{
    let { id } = req.params;
    const editListing = await  listing.findById(id);
    res.render("listings/edit.ejs", {editListing});
});

//Update existing Route
app.put("/Listings/:id", async (req, res) => {
    let { id } = req.params;
    await listing.findByIdAndUpdate(id, { ...req.body.listing });
    res.redirect(`/Listings/${id}`);
});

app.delete("/Listings/:id", async (req, res) => {
    let { id } = req.params;
    const deletedListing = await listing.findByIdAndDelete(id);
    console.log("Deleted Listing:", deletedListing);
    res.redirect("/Listings");
});


app.listen(8000, () => {
    console.log("Server is running on PORT-8000");
});