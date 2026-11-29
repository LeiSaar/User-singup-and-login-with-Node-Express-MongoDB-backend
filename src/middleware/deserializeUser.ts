import type { Request, Response, NextFunction } from "express";
import { verifyJwt } from "../utils/jwt.utils.js";
import lodash from "lodash";
import { verify } from "node:crypto";
import { reIssueAccessToken, findSession } from "../service/session.service.js";


const deserializeUser = async (req: Request, res: Response, next: NextFunction) => {
   const authorization = req.headers.authorization ?? "";

   console.log("Authorization header: ", authorization)  // better for debugging

   const accessToken = authorization.replace(/^Bearer\s/, "");

   console.log("Access token: ", accessToken);   // debug purpose

   const refreshToken = req.get("x-refresh"); // returns string || undefined

   if (!accessToken) {
      console.log("No acess token provided");
      return next();
   }

   const { decoded, valid, expired } = verifyJwt(accessToken);

   console.log("JWT valid: ", valid);
   console.log("JWT expired: ", expired);
   console.log("Decode JWT: ", decoded);

   if (valid && decoded) {
      // check whether the session still exists and is valid
      const session = await findSession({
         _id: lodash.get(decoded, "session"),
         valid: true
      });
      if (!session){
         return res.status(401).send("Session is no longer valid");
      }
      res.locals.user = decoded;
      return next();
   }

   if (expired && refreshToken) {
      const newAccessToken = await reIssueAccessToken({ refreshToken });
      if (newAccessToken) {
         res.setHeader('x-access-token', newAccessToken);
         const result = verifyJwt(newAccessToken);
         res.locals.user = result.decoded;
      }
   }

   return next();
}

export default deserializeUser;