import joi from "joi";

const createCustomerValidation = joi.object({
  name: joi.string().required(),
  phone: joi
    .string()
    .pattern(/^[0-9]{10}$/)
    .required(),
});

export default {
  createCustomerValidation,
};
