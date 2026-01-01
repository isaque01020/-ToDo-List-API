import mongoose from "mongoose";

async function conectaNaDB() {
    mongoose.connect(process.env.DB_STRING_CONNECTION);

    return mongoose.connection;
};

export default conectaNaDB;
