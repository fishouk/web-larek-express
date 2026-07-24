import { celebrate, Joi } from 'celebrate';

export const validateProductBody = celebrate({
  body: Joi.object().keys({
    title: Joi.string().required().min(2).max(30),
    image: Joi.object().keys({
      fileName: Joi.string().required().min(2).max(200),
      originalName: Joi.string().required().min(2).max(200),
    }).required(),
    category: Joi.string().required().min(2).max(30),
    description: Joi.string().optional().min(2).max(1000),
    price: Joi.number().min(0).allow(null).optional(),
  }),
});

export const validateOrderBody = celebrate({
  body: Joi.object().keys({
    payment: Joi.string().valid('card', 'online').required(),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
    address: Joi.string().required(),
    total: Joi.number().required(),
    items: Joi.array().items(Joi.string().hex().length(24)).min(1).required(),
  }),
});
