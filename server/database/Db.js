import mongoose from 'mongoose';
const connectdb = async () => {
    try {
        await mongoose.connect(`${process.env.mongo_uri}/user_auth`);
        console.log("Database connected successfully");
    } catch (error) {
        
        console.log(`Error connecting to the database: ${error.message}`);
    }
}
export default connectdb;