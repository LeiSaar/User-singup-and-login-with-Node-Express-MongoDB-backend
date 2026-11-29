import type { QueryFilter } from "mongoose";
import Usermodel, { type UserDocument} from "../models/user.models.js";
import lodash from "lodash";

interface CreateUserInput{
    email: string;
    name: string;
    password: string;
}

export async function createUser(input: CreateUserInput): Promise<UserDocument>{
       return await Usermodel.create(input);
    
}

export async function validatePassword ({email, password}: {email: string; password: string;}){
     const user = await Usermodel.findOne({email});
     if(!user){
        return false;
     }

     const isValid = await user.comparePassword(password);

     if (!isValid) return false;

     return lodash.omit(user.toJSON(), 'password');
}

export async function findUser (query: QueryFilter<UserDocument>){
    return Usermodel.findOne(query).lean();
}