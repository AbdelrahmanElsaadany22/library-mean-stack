import Joi from "joi"
export const loanBookSchema=Joi.object({
	body:{
		bookId: Joi.string().required(),
        userId:Joi.string().optional(),
        dueDate:Joi.date().greater('now').required(),
	},
	params: {},
	query: {},
})

export const returnBookSchema=Joi.object({
	body:{
		loanId: Joi.string().required(),
	},
	params: {},
	query: {},
})

export const returnBookByParamSchema = Joi.object({
	body: {},
	params: {
		loanId: Joi.string().required(),
	},
	query: {},
})
