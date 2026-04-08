import { Request, Response } from "express";
import { catchAsyncError } from "../../../utils/error.handler";
import reviewModel,{IReview} from "../model/review.model";
import UserModel from "../../user/model/user.model";
import BookModel from "../../book/model/book.model";

export const addReview=catchAsyncError(async(req:Request,res:Response)=>{
    const { bookName,userEmail }: { bookName: string,userEmail : string} = req.body;
    const user=await UserModel.findOne({email:userEmail})
    const book=await BookModel.findOne({name:bookName})
    if(!user||!book)
        return res.status(404).json({message:"USER or BOOK not founded"})
    const { rating,comment }: { rating: number,comment : string} = req.body;
    await 
    reviewModel.create({bookId:book?._id,userId:user?._id,bookName:book?.name,userEmail:user?.email,rating,comment})
    res.status(200).json({message:"Review added successfully"})
})

export const getReviews=catchAsyncError(async(req:Request,res:Response)=>{
    const name = (req.query?.name as string) || (req.body?.name as string)
    if(!name)
        return res.status(400).json({message:"Book name is required"})
    const book=await BookModel.findOne({name})
    if(!book)
        return res.status(404).json({message:"BOOK not founded"})
    const reviews=await reviewModel.find({bookId:book?._id})
    res.status(200).json({reviews})
})

export const deleteReview=catchAsyncError(async(req:Request,res:Response)=>{
    const {bookName,userEmail}:{bookName:string,userEmail:string}=req.body
    const user=await UserModel.findOne({email:userEmail})
    const book=await BookModel.findOne({name:bookName})
    if(!book||!user)
        return res.status(404).json({message:"USER or BOOK not founded"})
    const review=await reviewModel.findOneAndDelete({userEmail:user?.email,bookName:book?.name})
    if(!review)
        return res.status(404).json({message:"Review not found"})
    res.status(200).json({message:"Review Deleted succefully"})
})
