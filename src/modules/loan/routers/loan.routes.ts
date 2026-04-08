import { Router } from "express";
import { authenticate, authorize } from "../../../auth/auth.middleware";
import { getOverdueLoans, getUserLoans, loanBook, returnBook } from "../controller/loan.controller";
import { loanBookSchema, returnBookByParamSchema, returnBookSchema } from "../validations/loan.validations";
import { validate } from "../../../middlwares/validate";
const loanRouter=Router()

loanRouter.route('')
  .post(authenticate,authorize('admin','user'),validate(loanBookSchema),loanBook)

loanRouter.route('/user')
  .get(authenticate,authorize('admin','user'),getUserLoans)

loanRouter.route('/user/:userId')
  .get(authenticate,authorize('admin','user'),getUserLoans)

loanRouter.route('/overdue')
  .get(authenticate,authorize('admin'),getOverdueLoans)

loanRouter.route('/:loanId/return')
  .put(authenticate,authorize('admin','user'),validate(returnBookByParamSchema),returnBook)

loanRouter.route('/return')
  .patch(authenticate,authorize('admin','user'),validate(returnBookSchema),returnBook)

export default loanRouter
