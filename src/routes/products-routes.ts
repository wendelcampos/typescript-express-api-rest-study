import { Router } from "express"
import { myMiddleware } from "../middlewares/my-middleware"
import { ProductsController } from "../controllers/products-controller"

const productsRoutes = Router()
const productController = new ProductsController()

// Middleware global aplica para todas as rotas abaixo
// app.use(myMiddleware)

productsRoutes.get("/", productController.index)

// Middleware local em uma rota especifica.
productsRoutes.post("/", myMiddleware, productController.create)

export { productsRoutes }