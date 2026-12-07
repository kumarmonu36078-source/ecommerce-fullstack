import express from 'express'
import { addToCart, getAllCartItems, getSingleCart, updateCart, removeCartItems } from '../controller/cart.controller.js'
const app = express();
const router = express.Router()

router.route('/cart/add').post(addToCart)
router.route('/cart-items').get(getAllCartItems)
router.route('/cart/:id').get(getSingleCart)
router.route('/cart/update').put(updateCart)
router.route('/cart/delete').delete(removeCartItems)



export default router