import joi from "joi";

const createCustomerValidation = joi.object({
  name: joi.string().required(),
  quantity: joi.number().integer().positive().required(),
  price: joi.number().positive().required(),
});

export default {
  createCustomerValidation,
};
