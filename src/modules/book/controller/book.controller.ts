import { catchAsyncError } from "../../../utils/error.handler";
import { Request, Response } from "express";
import BookModel ,{ IBook }  from "../model/book.model";
import cloudinary from 'cloudinary';
import multer from 'multer';

cloudinary.v2.config({
  cloud_name: 'dghw5xgjh',
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
export const addBook=catchAsyncError(async(req:Request,res:Response)=>{
    const bookData: Partial<IBook> = req.body;
    const files = req.files as Express.Multer.File[];
    let images: string[] = [];
    if (files && files.length > 0) {
        for (const file of files) {
            const result = await cloudinary.v2.uploader.upload(`data:${file.mimetype};base64,${file.buffer.toString('base64')}`, {
                folder: 'books',
            });
            images.push(result.secure_url);
        }
    }
    bookData.images = images;
    const addedBook=await BookModel.create(bookData)
    res.status(200).json({message:"Book Added successfully"})
})
export const getAllBooks=catchAsyncError(async(req:Request,res:Response)=>{
    const books=await BookModel.find()
    if(!books)
        return res.status(404).json({message:"There is no books to show"})
    res.status(200).json({books})
})

export const getBooksPreview=catchAsyncError(async(req:Request,res:Response)=>{
    const limitParam = Number(req.query?.limit);
    const limit = Number.isFinite(limitParam) && limitParam > 0 ? Math.min(limitParam, 12) : 6;
    const books=await BookModel.find().limit(limit)
    res.status(200).json({books})
})
export const getBookById=catchAsyncError(async(req:Request,res:Response)=>{
    const id = req.params.id;
    const book = await BookModel.findById(id)
    if(!book)
        return res.status(404).json({message:"There is no book with this ID"})
    res.status(200).json({book})
})
export const getBookByName=catchAsyncError(async(req:Request,res:Response)=>{
    const { name }: { name: string } = req.body;
    const book = await BookModel.findOne({name})
    if(!book)
        return res.status(404).json({message:"There is no book by this name"})
    res.status(200).json({book})
})
export const getBooksForAuthor=catchAsyncError(async(req:Request,res:Response)=>{
    const {author}: { author: string }=req.body
    const book = await BookModel.find({author})//all books that the author write it
    if(!book)
        return res.status(404).json({message:"There is no book to this author"})
    res.status(200).json({book})
})

/**
 * Get books by category
 */
export const getBooksByCategory=catchAsyncError(async(req:Request,res:Response)=>{
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    
    if (!category) {
        return res.status(400).json({message:"Category is required"})
    }
    
    const books = await BookModel.find({category})
    if(!books || books.length === 0)
        return res.status(404).json({message:"There are no books in this category"})
    res.status(200).json({books})
})

export const deleteBook=catchAsyncError(async(req:Request,res:Response)=>{
    const { name }: { name: string } = req.body;
    const book=await BookModel.findOne({name})
    if(!book)
        return res.status(404).json({message:"There is no book by this name"})
    await BookModel.findOneAndDelete({name})
    res.status(200).json({message:"Book Deleted Successfully"})
})

export const updateBook=catchAsyncError(async(req:Request,res:Response)=>{
    const { name }: { name: string } = req.body;
    const updatedBook: Partial<IBook> = req.body;
    const files = req.files as Express.Multer.File[];
    let images: string[] = [];
    if (files && files.length > 0) {
        for (const file of files) {
            const result = await cloudinary.v2.uploader.upload(`data:${file.mimetype};base64,${file.buffer.toString('base64')}`, {
                folder: 'books',
            });
            images.push(result.secure_url);
        }
        updatedBook.images = images;
    }
    const book=await BookModel.findOneAndUpdate({name},updatedBook)
    if(!book)
        return res.status(404).json({message:"There is no book by this name"})
    res.status(200).json({message:"Book Updated Successfully"});
})
