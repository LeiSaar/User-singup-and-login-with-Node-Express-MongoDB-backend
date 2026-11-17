import type {Express, Request, Response} from "express";
import { createUserHandler} from "./controller/user.controller.js";
import validateResource from "../src/middleware/validateResource.js";
import { createUserSchema } from "./schema/user.schema.js";

function routes(app:Express){
      app.get("/healthcheck", (req:Request, res: Response)=> {
          res.sendStatus(200);
      });
       
      app.post("/api/users", validateResource(createUserSchema), createUserHandler);

}

export default routes;