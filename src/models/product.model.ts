import { model, Schema } from "mongoose";

export interface IProduct {
    _id?: string;
    name: string;
    price: number;
    stock: number;
    description: string;
    code: number;
    status: boolean;
    category: string;
    thumbnails: string[];
}

const ProductSchema = new Schema({
    name: { type: String, required: true},
    price: { type: Number, required: true},
    stock: { type: Number, required: true},
    description: { type: String, required: true},
    code: { type: Number, required: true},
    status: { type: Boolean, required: true},
    category: { type: String, required: true},
    thumbnails: { type: Array<String>, required: true}
})

//      Se crea el modelo                   En esta colección de nuestra base
export const ProductModel = model<IProduct>("products", ProductSchema) 