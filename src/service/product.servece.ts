import type {QueryFilter, QueryOptions, UpdateQuery} from "mongoose";
import type { ProductInput, Product} from "../models/product.model.js";
import productModel from "../models/product.model.js";

export async function createProduct(input: ProductInput){
    return productModel.create(input);
};

// find a single product and returns a plain javascript object by default
export async function findProduct (query: QueryFilter<Product>, options: QueryOptions = {}){
    return productModel.findOne(query, null, options).lean();
};

// find and update a producdt and returns the updated document
export async function findAndUpdateProduct(query: QueryFilter<Product>, update: UpdateQuery<Product>, options: QueryOptions){
    return productModel.findOneAndUpdate(
        query, 
        update, 
        {
            ...options,
            new: true,
            runValidators: true,
        });
};

// delete a product and returns the deletion result
export async function deleteProduct(query: QueryFilter<Product>){
    return productModel.deleteOne(query);
}

