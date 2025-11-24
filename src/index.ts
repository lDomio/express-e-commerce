import express from 'express'
import { productRoutes } from './routes/productRoutes'
import { cartRoutes } from './routes/cartRoutes'
const app = express()
const port = 8080

app.use(express.json())

app.use('/api/products/', productRoutes)
app.use('/api/carts/', cartRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
