import {Schema, Types, model} from "mongoose";
import type {HydratedDocument} from "mongoose";
import {customAlphabet} from "nanoid";

const nanoid = customAlphabet("abcdefghijklmnopqrstuvwxyz0123456789", 10);

// fields stored in the database
export interface Product{
    productId: string;
    user: Types.ObjectId;
    title: string;
    description: string;
    price: number;
    image: string;
    createdAt: Date;
    updatedAt: Date;
}

// data provided when creating a product
export type ProductInput = Omit<Product, "productId" | "createdAt" | "updatedAt">;

// a mongoose document
export type ProductDocument = HydratedDocument<Product>;

// schema
const productSchema = new Schema<Product>({
    productId: {
        type: String,
        required: true,
        unique: true,
        default: () => `product_${nanoid()}`,
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    title: {type: String, required: true, trim: true},
    description: {type: String, required: true, trim: true},
    price: {type: Number, required: true, min: 0},
    image: {type: String, required: true, trim: true},
    },
    {
        timestamps: true,
    }
);

// model
const productModel = model<Product>("Product", productSchema);

export default productModel;
