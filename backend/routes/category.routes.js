import express from 'express'
import { getAllCategories, createNewCategory, getCategoryById, updateCategory, deleteCategory } from '../controller/category.controller.js'
import upload from "../utils/multer.js";
const app = express();
const router = express.Router()

router.route('/add').post(upload.single('image'), createNewCategory)
router.route('/').get(getAllCategories)
router.route('/:id').get(getCategoryById)
router.route('/update').put(updateCategory)
router.route('/delete').delete(deleteCategory)




export default router