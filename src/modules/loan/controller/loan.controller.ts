import { Request ,Response} from "express"
import { AppError, catchAsyncError } from "../../../utils/error.handler"
import cron from 'node-cron';
import UserModel from "../../user/model/user.model";
import BookModel from "../../book/model/book.model";
import LoanModel,{ILoan} from "../model/loan.model";

export const loanBook=catchAsyncError(async(req:Request,res:Response)=>{
    const { bookId, dueDate }:{bookId:string,dueDate:Date} = req.body;
    const requestedUserId = typeof req.body.userId === 'string' ? req.body.userId : undefined;
    const userId = requestedUserId && req.user?.role === 'admin' ? requestedUserId : req.user?.id;

    if (!userId) {
        throw new AppError("User not authenticated", 401);
    }

    const [user, book] = await Promise.all([
        UserModel.findById(userId),
        BookModel.findById(bookId),
    ]);

    if(!book||!user) {
        throw new AppError("USER or BOOK not founded",404);
    }

    const activeLoan = await LoanModel.findOne({
        bookId,
        userId,
        status: { $in: ['active', 'overdue'] },
    });

    if (activeLoan) {
        throw new AppError("This user already has an active loan for this book", 400);
    }

    const bookCopies=book?.quantity ?? 0
    if (bookCopies <= 0) {
        throw new AppError("Book not available for borrowing", 400);
    }

    book.quantity -= 1;
    await book.save();

    const loan = await LoanModel.create({
        bookId,
        userId,
        dueDate,
        borrowedAt: new Date(),
        status: 'active',
    });

    const userInterst=book.category;
    if(!user.interests.includes(userInterst)){
        user.interests.push(userInterst);
        await user.save();
    }

    res.status(201).json({ message: "Book successfully borrowed", loan });
});

export const getUserLoans = catchAsyncError(async (req: Request, res: Response) => {
    const paramUserId = req.params.userId;
    const userId = !paramUserId || paramUserId === 'me' ? req.user?.id : paramUserId;

    if (!userId) {
        throw new AppError("User not authenticated", 401);
    }

    if (req.user?.role !== 'admin' && req.user?.id !== userId) {
        throw new AppError("Forbidden", 403);
    }

    const loans = await LoanModel.find({ userId })
        .sort({ borrowedAt: -1 })
        .populate('bookId', 'name');

    const normalizedLoans = loans.map((loan: any) => {
        const loanObj = loan.toObject();
        return {
            ...loanObj,
            bookName: loanObj.bookId?.name || null,
        };
    });

    res.status(200).json({ loans: normalizedLoans });
});

export const returnBook = catchAsyncError(async(req: Request, res: Response) => {
    const loanId = req.params.loanId || req.body.loanId;

    if (!loanId) {
        throw new AppError("Loan ID is required", 400);
    }

    const loan = await LoanModel.findById(loanId);
    if (!loan) {
        throw new AppError("Loan not found", 404);
    }

    if (req.user?.role !== 'admin' && req.user?.id !== String(loan.userId)) {
        throw new AppError("Forbidden", 403);
    }

    if (loan.status === 'returned' || loan.returnedAt) {
        throw new AppError("Book already returned", 400);
    }

    const book = await BookModel.findById(loan.bookId);
    if (!book) {
        throw new AppError("Book not found for this loan", 404);
    }

    loan.returnedAt = new Date();
    loan.status = 'returned';
    await loan.save();

    book.quantity += 1;
    await book.save();

    res.status(200).json({ message: "Book successfully returned", loan });
});

export const getOverdueLoans = catchAsyncError(async (req: Request, res: Response) => {
    const loans = await LoanModel.find({
        dueDate: { $lt: new Date() },
        status: { $in: ['active', 'overdue'] },
        returnedAt: { $exists: false },
    }).sort({ dueDate: 1 });

    res.status(200).json({ loans });
});

cron.schedule('0 0 * * *', async () => {
    try {
        const overdueLoans: ILoan[] = await LoanModel.find({
            dueDate: { $lt: new Date() },
            status: 'active',
            returnedAt: { $exists: false }
        });

        for (const loan of overdueLoans) {
            loan.status = 'overdue';
            await loan.save();
        }

        console.log(`Marked ${overdueLoans.length} overdue loans.`);
    } catch (error) {
        console.error('Error updating overdue loans:', error);
    }
});
