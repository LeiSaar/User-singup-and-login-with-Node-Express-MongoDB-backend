import type {Request, Response} from "express";
import {validatePassword } from "../service/user.service.js"
import { createSession, findSessions, updateSession, updateSessions } from "../service/session.service.js";
import { signJwt } from "../utils/jwt.utils.js";
import config from "config";

export async function createUserSessionHandler (req: Request, res: Response){

    // validate the user's password
    const user = await validatePassword(req.body);

    if(!user){
        return res.status(401).send("Invalid email or password");
    }

    // create a session

    const session =  await createSession (user._id, req.get("user-agent") || ""); 

    // create an access token

    const accessToken = signJwt(
        {...user, session: session._id},
        {expiresIn: config.get("accessTokenTtl")}  // 15 minutes
    );

    // create a refresh token

    const refreshToken  = signJwt (
        {...user, session: session._id},
        {expiresIn: config.get("refreshTokenTtl")} // 15 minutes
    );

    // return access & refresh tokens

    return res.send({accessToken, refreshToken});
}


export async function getUserSessionHandler (req: Request, res: Response){
    const userId = res.locals.user._id;
    console.log(userId);
    const sessions = await findSessions({user: userId, valid: true});
    console.log(sessions);
    return res.send(sessions);
}

export async function deleteSessionHandler (req: Request, res: Response){
    const sessionId = res.locals.user.session;
    await updateSession({_id: sessionId}, {valid: false});
    return res.send({
        message: "You have successfully deleted your current session",
        acessToken: null,
        refreshToken: null,
    })
}

export async function deleteSessionsHandler (req: Request, res: Response){
    const userId = res.locals.user._id;

    await updateSessions (
        {user:userId},
        {valid: false}
    );

    return res.send({
        message: "You have sucessfully deleted all sessions.",
        accessToken: null,
        refreshToken: null,
    });
}

// Note: don't forget to set the Bearer Token with "accessToken " for the Authorization in Postman !!! 
