import { Router } from "express"
import { authenticate, authorize } from "../../../auth/auth.middleware"
import { addBook, deleteBook, getAllBooks, getBookById, getBookByName, getBooksForAuthor, getBooksByCategory, getBooksPreview, updateBook } from "../controller/book.controller"
import { validate } from "../../../middlwares/validate"
import { AddBookSchema, deleteBookSchema, getBookByNameSchema, getBooksForAuthorSchema, updateBookSchema } from "../validations/book.validations"
import multer from 'multer'

const BookRouter=Router()

const upload = multer({ storage: multer.memoryStorage() })

BookRouter.route('/Preview').get(getBooksPreview)
BookRouter.route('/Books').get(authenticate,authorize('admin','user'),getAllBooks)
BookRouter.route('/Category').get(authenticate,authorize('admin','user'),getBooksByCategory)
BookRouter.route('/:id').get(authenticate,authorize('admin','user'),getBookById)
BookRouter.route('/BooksOfAuthor').get(authenticate,authorize('admin','user'),validate(getBooksForAuthorSchema),getBooksForAuthor)




//tmam
BookRouter.route('/Book').post(authenticate,authorize('admin'),upload.array('images', 10),validate(AddBookSchema),addBook)
.get(authenticate,authorize('admin','user'),validate(getBookByNameSchema),getBookByName)
.delete(authenticate,authorize('admin'),validate(deleteBookSchema),deleteBook)
.put(authenticate,authorize('admin'),upload.array('images', 10),validate(updateBookSchema),updateBook)

export default BookRouter


