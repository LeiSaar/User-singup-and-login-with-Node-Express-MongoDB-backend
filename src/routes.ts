import type {Express, Request, Response} from "express";
import { createUserHandler} from "./controller/user.controller.js";
import validateResource from "../src/middleware/validateResource.js";
import { createUserSchema } from "./schema/user.schema.js";
import { createUserSessionHandler, deleteSessionHandler, deleteSessionsHandler, getUserSessionHandler } from "./controller/session.controller.js";
import { createSessionSchema } from "./schema/session.schema.js";
import requireUser from "./middleware/requireUser.js";

function routes(app:Express){
      app.get("/healthcheck", (req:Request, res: Response)=> { res.sendStatus(200);});
       
      app.post("/api/users", validateResource(createUserSchema), createUserHandler);

      app.post ("/api/sessions", validateResource(createSessionSchema), createUserSessionHandler);

      app.get("/api/sessions", requireUser, getUserSessionHandler);   // copy the access token into the Authorization's Bearer Token section 

      // logout from current devide
      app.delete("/api/sessions/delteone", requireUser, deleteSessionHandler);

      // logout from all devices
      app.delete("/api/sessions/deleteall", requireUser, deleteSessionsHandler);
}

export default routes;