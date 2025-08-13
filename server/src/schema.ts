import { z } from 'zod';

// Product schema with proper numeric handling
export const productSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(), // Nullable field, not optional (can be explicitly null)
  price: z.number().positive(), // Price must be positive
  stock_quantity: z.number().int().nonnegative(), // Stock must be non-negative integer
  created_at: z.coerce.date(), // Automatically converts string timestamps to Date objects
  updated_at: z.coerce.date()
});

export type Product = z.infer<typeof productSchema>;

// Input schema for creating products
export const createProductInputSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().nullable().optional(), // Can be null or omitted
  price: z.number().positive("Price must be positive"),
  stock_quantity: z.number().int().nonnegative("Stock quantity must be non-negative")
});

export type CreateProductInput = z.infer<typeof createProductInputSchema>;

// Input schema for updating products
export const updateProductInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Product name is required").optional(),
  description: z.string().nullable().optional(), // Can be null or undefined
  price: z.number().positive("Price must be positive").optional(),
  stock_quantity: z.number().int().nonnegative("Stock quantity must be non-negative").optional()
});

export type UpdateProductInput = z.infer<typeof updateProductInputSchema>;

// Schema for getting a single product by ID
export const getProductInputSchema = z.object({
  id: z.number()
});

export type GetProductInput = z.infer<typeof getProductInputSchema>;

// Schema for deleting a product by ID
export const deleteProductInputSchema = z.object({
  id: z.number()
});

export type DeleteProductInput = z.infer<typeof deleteProductInputSchema>;