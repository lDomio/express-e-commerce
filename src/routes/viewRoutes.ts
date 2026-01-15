import { Router } from "express";
import { ProductService } from "../services/productService.js";
import { QueryParamsDto } from "../dtos/queryParams.js";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { CartService } from "../services/cartService.js";
export const viewRoutes = Router();

viewRoutes.get('/products', async (req, res) => {
    try {
        const query = plainToInstance(QueryParamsDto, req.query)
        const error = await validate(query)
        if (error.length > 0) return res.status(404).render('realtimeProducts', { products: [] }) 
        const products = (await ProductService.getAll(query)).payload
        return res.render('realtimeProducts', { products })
    } catch (err) {
        console.error('Error fetching products:', err)
        return res.status(500).render('realtimeProducts', { products: [] })
    }
})

viewRoutes.get('/products/:pid', async (req, res) => {
    try {
        const {pid} = req.params
        const product = await ProductService.getOne(pid)
        return res.render('getOneProduct', { product })
    } catch (err) {
        console.error('Error fetching products:', err)
        return res.status(500).render('getOneProduct', { products: {} })
    }
})

viewRoutes.get('/carts/:cid', async (req, res) => {
    try {
        const { cid } = req.params 
        const carrito = await CartService.getOne(cid)
        return res.render('realtimeProducts', { carrito })
    } catch (err) {
        console.error('Error fetching products:', err)
        return res.status(500).render('realtimeProducts', { products: [] })
    }
})