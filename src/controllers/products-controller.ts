import { Request, Response } from 'express'
import { AppError } from '../utils/app-error'
import { z } from 'zod'

class ProductsController {
  /* 
    * index - GET para listar varios registros
    * show - GET para exibir um registro especifico 
    * create - POST para criar um registro
    * update - PUT para atualizar um registro
    * remove - DELETE para deletar um registro
  */

  index(request: Request, response: Response) {
    const { page, limit } = request.query

    response.send(`Pagina ${page} de ${limit}`)
  }

  create(request: Request, response: Response) {

    const bodySchema = z.object({
      //nullish deixa o campo opcional 
      name: z
        .string({ required_error: "Name is required" })
        .trim()
        .min(6, { message: 'Name must be 6 or more characters' }),
      price: z
        .number({ required_error: "Price is required" })
        .positive({ message: "Price must be positive" }), 
    })

    const { name, price } = bodySchema.parse(request.body)

    // if(!name) {
    //   throw new AppError("Nome do produto é obrigatorio!", 401)
    // }

    // if(name.trim().length < 6) {
    //   throw new AppError("Nome do produto precisa ter pelo menos 6 caracteres")
    // }

    // if(!price) {
    //   throw new AppError("Preço do produto é obrigatorio!", 401)
    // }

    // if(price < 0) {
    //   throw new AppError("Preço do produto não pode ser menor do que 0", 401)
    // }

    try {
      // response.send(`Produto ${name} custa $ ${price}`)
      response.status(201).json({ name, price, user_id: request.user_id })
    } catch (error) {
       // throw new Error("Erro ao tentar criar um produto")
      throw new AppError("Erro ao tentar criar um produto!")
    }
  }
}

export { ProductsController }