import mongoose, { Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  image: {
    fileName: string;
    originalName: string;
  };
  category: string;
  description?: string;
  price: number | null;
}

const productSchema = new mongoose.Schema<IProduct>({
  title: {
    type: String,
    unique: true,
    required: [true, 'Поле "title" должно быть заполнено'],
    minlength: [2, 'Минимальная длина поля "title" - 2'],
    maxlength: [30, 'Максимальная длина поля "title" - 30'],
  },
  image: {
    type: new mongoose.Schema({
      fileName: {
        type: String,
        required: [true, 'Поле "fileName" должно быть заполнено'],
        minlength: [2, 'Минимальная длина поля "fileName" - 2'],
        maxlength: [200, 'Максимальная длина поля "fileName" - 200'],
      },
      originalName: {
        type: String,
        required: [true, 'Поле "originalName" должно быть заполнено'],
        minlength: [2, 'Минимальная длина поля "originalName" - 2'],
        maxlength: [200, 'Максимальная длина поля "originalName" - 200'],
      },
    }, { _id: false }),
    required: [true, 'Поле "image" должно быть заполнено'],
  },
  category: {
    type: String,
    required: [true, 'Поле "category" должно быть заполнено'],
    minlength: [2, 'Минимальная длина поля "category" - 2'],
    maxlength: [30, 'Максимальная длина поля "category" - 30'],
  },
  description: {
    type: String,
    minlength: [2, 'Минимальная длина поля "description" - 2'],
    maxlength: [1000, 'Максимальная длина поля "description" - 1000'],
  },
  price: {
    type: Number,
    default: null,
    validate: {
      validator(value: number | null) {
        return value === null || value >= 0;
      },
      message: 'Поле "price" должно быть положительным числом или null',
    },
  },
}, { versionKey: false });

export default mongoose.model<IProduct>('product', productSchema);
