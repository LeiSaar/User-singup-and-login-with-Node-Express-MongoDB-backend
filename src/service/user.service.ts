import Usermodel, { type UserDocument} from "../models/user.models.js";

interface CreateUserInput{
    email: string;
    name: string;
    password: string;
}

export async function createUser(input: CreateUserInput): Promise<UserDocument>{
    try {
        return await Usermodel.create(input);
    } catch (e:unknown) {
        throw e;
    }
}