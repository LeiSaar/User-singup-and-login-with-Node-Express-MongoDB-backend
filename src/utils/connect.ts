import config from 'config';
import log from "./logger.js";
import mongoose from 'mongoose';

async function connect(){
    const dbUri = config.get<string>("dbUri");

    try {
        await mongoose.connect(dbUri);
        log.info("DB connected");
    } catch (error) {
        log.error("Could not connect to db");
        process.exit(1);
    }
}

export default connect;