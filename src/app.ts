import express from "express";
import config from 'config';
import connect from "./utils/connect.js";
import log from "./utils/logger.js";
import routes from "./routes.js"

const port = config.get<number>('port');

const app = express();

app.use(express.json());  // express will parse the incoming JSON request for us, otherwise the incomming request will be undefined

routes(app);

app.listen(port, async()=>{
    log.info(`App is running at http://localhost:${port}`);
    await connect();    
})