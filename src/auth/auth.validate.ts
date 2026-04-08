import Joi from "joi"

export const signupSchema = Joi.object({
	body: {
        name: Joi.string().min(3).required(),
		email: Joi.string().email().required(),
		password: Joi.string().min(6).required(),
        address: Joi.string().min(5).required(),
		role:Joi.string().valid('user', 'admin').optional(),
        age:Joi.number().min(13).max(120).required()
	},
	params: {},
	query: {},
})

export const signinSchema=Joi.object({
	body:{
		email: Joi.string().required(),
		password: Joi.string().required(),
	},
	params: {},
	query: {},
})
