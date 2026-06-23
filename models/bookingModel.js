let { MongoClient, ObjectId } = require("mongodb");
let url = process.env.MONGO_URL;

let add = async (obj, res) => {
    let client = new MongoClient(url);
    try {
        await client.connect();
        let db = client.db("Mern");
        let collection = db.collection("events");
        let result = await collection.insertOne(obj);
        res.send(result);
    } catch (err) {
        console.error("Error adding booking:", err);
        res.status(500).send(err);
    } finally {
        await client.close();
    }
};

let get = async (res) => {
    let client = new MongoClient(url);
    try {
        await client.connect();
        let db = client.db("Mern");
        let collection = db.collection("events");
        let result = await collection.find().toArray();
        res.send(result);
    } catch (err) {
        console.error("Error getting bookings:", err);
        res.status(500).send(err);
    } finally {
        await client.close();
    }
};

let updateBooking = async (id, obj, res) => {
    let client = new MongoClient(url);
    try {
        await client.connect();
        let db = client.db("Mern");
        let collection = db.collection("events");
        let result = await collection.updateOne({ _id: new ObjectId(id) }, { $set: obj });
        res.send(result);
    } catch (err) {
        console.error("Error updating booking:", err);
        res.status(500).send(err);
    } finally {
        await client.close();
    }
};

let deleteBooking = async (id, res) => {
    let client = new MongoClient(url);
    try {
        await client.connect();
        let db = client.db("Mern");
        let collection = db.collection("events");
        let result = await collection.deleteOne({ _id: new ObjectId(id) });
        res.send(result);
    } catch (err) {
        console.error("Error deleting booking:", err);
        res.status(500).send(err);
    } finally {
        await client.close();
    }
};

module.exports = { add, get, updateBooking, deleteBooking };
