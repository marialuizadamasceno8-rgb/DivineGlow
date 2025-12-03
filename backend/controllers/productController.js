import Product from "../models/product.js"

export const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products)
}

export const createProduct = async (req, res) => {
  const newProduct = await Product.create(req.body)
  res.json(newProduct)
}