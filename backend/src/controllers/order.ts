import { NextFunction, Request, Response } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { total, items } = req.body;

    const products = await Product.find({ _id: { $in: items } });

    if (products.length !== items.length) {
      const foundIds = products.map((product) => product._id.toString());
      const missingId = items.find((id: string) => !foundIds.includes(id));
      return next(new BadRequestError(`Товар с id ${missingId} не найден`));
    }

    const notForSale = products.find((product) => product.price === null);
    if (notForSale) {
      return next(new BadRequestError(`Товар с id ${notForSale._id} не продается`));
    }

    const calculatedTotal = products.reduce((sum, product) => sum + (product.price || 0), 0);
    if (calculatedTotal !== total) {
      return next(new BadRequestError('Неверная сумма заказа'));
    }

    return res.send({
      id: faker.string.uuid(),
      total,
    });
  } catch (error) {
    return next(error);
  }
};

export default createOrder;
