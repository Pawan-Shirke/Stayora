const mongoose = require("mongoose");
const initdata = require("./data.js");
const listing = require("../models/listing.js");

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

const DBinit = async() => {
    await listing.deleteMany();
    await listing.insertMany(initdata.data);
    console.log("Data was added Successfully");
};

DBinit();