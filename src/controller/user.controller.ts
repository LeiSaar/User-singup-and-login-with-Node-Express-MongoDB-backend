import type {Request, Response} from "express";
import log from "../utils/logger.js";
import lodash from "lodash";
import { createUser } from "../service/user.service.js";
import type { CreateUserInput } from "../schema/user.schema.js";

const {omit} = lodash;

export async function createUserHandler (req: Request<{}, {}, CreateUserInput["body"]>, res: Response):Promise<void>{
    try {
        const user = await createUser(req.body);
        res.status(200).json(omit(user.toJSON(), ["password"]));  // sends the user document to the HTTP client
    } catch (e:any)
    {
        log.error(e);
     res.status(409).send("Unable to create user");
    }
}


// user native JavaScript to remove the password property with javascrip destructuring
// const {password, ...userWithoutPassword} = user.toJSON();
// res.status(201).json(userWithoutPassword);