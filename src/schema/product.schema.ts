import {z} from "zod";

const productBodySchema = z.object({
        title: z.string().trim().min(1, "Title should be at least 1 character"),
        description: z.string().min(120, "Description should be at least 120 characters long"),
        price: z.number().positive("Price must be greater than zero"),
        image: z.string().min(1, "image is required"),
    });

const paramsSchema = z.object({
        productId: z.string({
            error: "ProductId is required"
        }).min(1, "product ID should be at least 1 character"),
    });

export const createProductSchema = z.object({
    body: productBodySchema});

// update product (All fields optional)
export const updateProductSchema = z.object({
    body: productBodySchema.partial(),
    params: paramsSchema,
});

export const deleteProductSchema = z.object({
    params: paramsSchema,
});

export const getProductSchema = z.object({
    params: paramsSchema,
});

export type CreateProductInput =z.infer<typeof createProductSchema>;
export type UpdateProductInput =z.infer<typeof updateProductSchema>;
export type ReadProductInput =z.infer<typeof getProductSchema>;
export type DeleteProductInput =z.infer<typeof deleteProductSchema>;