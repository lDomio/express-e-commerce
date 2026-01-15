import 'reflect-metadata'
import express from 'express'
import { productRoutes } from './routes/productRoutes.js'
import { cartRoutes } from './routes/cartRoutes.js'
import { viewRoutes } from './routes/viewRoutes.js'
import * as handlebars from "express-handlebars"
import { WebsocketService } from './services/websocketsService.js'
import cookieParser from 'cookie-parser';
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { createServer } from 'http'
import { initMongoDb } from './config/connection.js'
import './models/product.model.js'
import './models/cart.model.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const port = 8080

app.engine('handlebars', handlebars.engine())
app.set('view engine', 'handlebars')
app.set('views', join(__dirname, 'views'))

app.use(express.urlencoded({ extended: true }));
app.use(express.json())
app.use(cookieParser());

app.use('/api/products/', productRoutes)
app.use('/api/carts/', cartRoutes)
app.use('/api/views', viewRoutes)

const http = createServer(app)
const ws = WebsocketService.getInstance()
ws.initialize(http)

initMongoDb().then(
  () => console.log('Base de datos conectada')
).catch(
  (err) => console.error(err)
)

http.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

