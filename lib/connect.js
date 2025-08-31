import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
mongoose.connect(process.env.MONGO).then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

export default mongoose;