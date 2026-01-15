import { CartDto, CartProductDto, CreateCartDto } from '../dtos/cart.js'
import { CartModel, type ICart } from '../models/cart.model.js'
import type { Model } from 'mongoose'
import { plainToInstance } from 'class-transformer'

export class CartManager {
    private model: Model<ICart>

    constructor(model: Model<ICart>) {
        this.model = model
    }

    async getAll(): Promise<CartDto[]> {
        try {
            const carritosModel = await this.model.find().lean()
            return plainToInstance(CartDto, carritosModel)
        } catch(err) {
            return []
        }
    }

    async getOne(cid: string): Promise<CartDto> {
        const carritoModel = await this.model.findById(cid).populate('products.productId').lean()
        if (!carritoModel) throw new Error('Cart not found')
        return plainToInstance(CartDto, carritoModel)
    }

    async getProductsByCartId(cid: string): Promise<CartProductDto[]> {
        const carritoBuscado = await this.getOne(cid)
        return carritoBuscado?.products ?? []
    }

    async createCart(body: CreateCartDto): Promise<CartDto> {
        const nuevoCarritoModel = await this.model.create(body)
        const nuevoCarrito = plainToInstance(CartDto, nuevoCarritoModel)
        return nuevoCarrito
    }

    async addProductToCart(cid: string, pid: string): Promise<CartDto| null> {
        const result = await this.model.updateOne({_id: cid, 'products.productId': pid}, {$inc: { 'products.$.quantity': 1 }})
        if (result.modifiedCount === 0) await this.model.updateOne({ _id: cid }, {$push: { products: { productId: pid, quantity: 1 }}}) 
        const carrito = await this.getOne(cid)    
        return carrito
    }

    async addProductsArrayToCart(cid: string, pid: string[]): Promise<CartDto> {
        for (const productId of pid) {
            await this.addProductToCart(cid, productId)              
        }
        return await this.getOne(cid)
    }

    async updateProductQuantityInCart(cid: string, pid: string, quantity: number): Promise<CartDto> {
        const result = await this.model.updateOne({_id: cid, 'products.productId': pid}, {$inc: {'products.$.quantity': quantity}})
        if (result.modifiedCount === 0) await this.model.updateOne({ _id: cid }, {$push: { products: { productId: pid, quantity: quantity }}}) 
        return await this.getOne(cid)
    }

    async deleteProductFromCart(cid: string, pid?: string): Promise<CartDto> {
        pid ? await this.model.updateOne({_id: cid, 'products.productId': pid}, {$pull: {products: {productId: pid}}}) : await this.model.updateOne({_id: cid}, {$set: {products: []}})
        return await this.getOne(cid)
    }
}

export const CartService = new CartManager(CartModel)