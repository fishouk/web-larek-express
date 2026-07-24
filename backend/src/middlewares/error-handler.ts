import { NextFunction, Request, Response } from 'express';
import { isCelebrateError } from 'celebrate';

interface IError extends Error {
  statusCode?: number;
}

const errorHandler = (
  err: IError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (isCelebrateError(err)) {
    const errorBody = err.details.get('body')
      || err.details.get('params')
      || err.details.get('query')
      || err.details.get('headers');
    const message = errorBody?.details[0]?.message || 'Ошибка валидации данных';

    return res.status(400).send({ message });
  }

  const { statusCode = 500, message } = err;

  return res.status(statusCode).send({
    message: statusCode === 500
      ? 'На сервере произошла ошибка'
      : message,
  });
};

export default errorHandler;
