import SessionModel from "../models/session.models.js";
import type { SessionDocument } from "../models/session.models.js";
import type {QueryFilter, Types, UpdateQuery} from "mongoose";
import { signJwt, verifyJwt } from "../utils/jwt.utils.js";
import lodash from "lodash";
import config from "config";
import { findUser } from "./user.service.js";

export async function createSession(userId: Types.ObjectId, userAgent: string){
    const session = await SessionModel.create({user: userId, userAgent});
    return session.toJSON();
}

export async function findSessions (query: QueryFilter<SessionDocument>){
      return SessionModel.find(query).lean();
}

export async function updateSession(query: QueryFilter<SessionDocument>, update: UpdateQuery<SessionDocument>){
    return SessionModel.updateOne(query, update);
}

export async function updateSessions(query:QueryFilter<SessionDocument>, update: UpdateQuery<SessionDocument>){
    return SessionModel.updateMany(query, update);
}

export async function reIssueAccessToken ({refreshToken}: {refreshToken: string}){
    const {decoded} = verifyJwt(refreshToken);

    if (!decoded || !lodash.get(decoded, "session")) return false;

    const session = await SessionModel.findById(lodash.get(decoded, "session"));

    if (!session || !session.valid ) return false;
    
    const user = await findUser({_id: session.user});

    if (!user) return false;

     const accessToken = signJwt(
        {...user, session: session._id},
        {expiresIn: config.get("accessTokenTtl")}  // 15 minutes
    );

    return accessToken;

}

// Note: 
// import: Used for actual JavaScript values that exist at run time
// import type: Used for TypeScript types and interfaces that disppear during compilation. 


// find a session by its ID
export async function findSession (query: QueryFilter<SessionDocument>){
    return SessionModel.findOne(query).lean();
}