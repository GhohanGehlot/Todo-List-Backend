import mongoose  from "mongoose";


const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI  , {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log("MongoDb is Connected Successfully")
    } catch (error) {

     console.error("Connection Failed" , error);
     process.exit(1);
       
        
    }

}

export default connectDb;



