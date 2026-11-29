import mongoose, {type HydratedDocument} from 'mongoose';
import bcrypt from 'bcrypt';
import config from 'config';

export interface User{
    email: string;
    name: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}

interface UserMethods{
    comparePassword(candidatePassword: string): Promise<boolean>;
}

type UserModel = mongoose.Model<User, {}, UserMethods>;

export type UserDocument = HydratedDocument<User, UserMethods>;

const userSchema = new mongoose.Schema<User, UserModel, UserMethods>({
    email: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
},
{
    timestamps: true,
}
);

// userSchema.pre() is a mongoose middleware, also known as a hook. 
// It allows you to execute some code automatically before or after certain mongoose operations
// pre("save") menas before mongoose saves a document to MongoDB, excute the following function to genrate salt and hash password
userSchema.pre("save", async function(){  // a normal function has its own this, which mongoose can bind to the current document. An arrow function inherits this from its surrounding scope, so mongoose cannot bind it in the same way

    if (!this.isModified("password")){
        return;
    }

    const salt = await bcrypt.genSalt(config.get<number>('saltWorkFactor'));

    this.password = await bcrypt.hash(this.password, salt);

})

userSchema.methods.comparePassword = async function(candidatePassword: string) :Promise<boolean> {

     return bcrypt.compare(candidatePassword, this.password).catch(()=> false);
};

const Usermodel = mongoose.model("User", userSchema);
// Mongoose normally converts "User" into the collection name: "users", because mongoose generally lowercases and pluralizes model names

export default Usermodel;
