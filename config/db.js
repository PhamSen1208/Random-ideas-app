const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const dbName = mongoose.connection.db.databaseName;
        console.log(`Kết nối MongoDB thành công! Database: ${dbName}`);
    } catch (err) {
        console.error('Không thể kết nối MongoDB:', err.message);
        throw err;
    }
};

module.exports = connectDB;
