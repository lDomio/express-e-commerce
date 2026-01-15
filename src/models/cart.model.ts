import { model, Schema } from "mongoose";
import { CartProductDto } from "../dtos/cart.js";

export interface ICart {
    _id?: string;
    products: CartProductDto[];
}

const CartProductSchema = new Schema({
    productId: {
        type: Schema.Types.ObjectId,
        ref: 'products',
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    }
});

const CartSchema = new Schema({
    products: [CartProductSchema],
});

export const CartModel = model<ICart>("carts", CartSchema)