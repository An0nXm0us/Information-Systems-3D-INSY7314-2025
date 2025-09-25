import express from "express";
import db from "../db/conn.js";
import { ObjectId } from "mongodb";

const router = express.Router();

// Get all the entries
router.get("/", async (req, res) => {
    let collection = db.collection("posts");
    let results = await collection.find({}).toArray();
    res.send(results).status(200);
});

// Create new entry
router.post("/upload", async (req, res) => {
    let newDocument = {
        user: req.body.user,
        content: req.body.content,
        image: req.body.image,
    };

    let collection = db.collection("posts");
    let result = await collection.insertOne(newDocument);
    res.send(result).status(204);
});