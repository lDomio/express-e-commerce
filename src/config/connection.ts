import { connect } from "mongoose";

const url = process.env.MONGO_URL

export const initMongoDb = async () => {
    try {
      await connect(url!)
    } catch (error) {
      throw new Error(error as string)  
    }
}