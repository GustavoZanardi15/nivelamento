import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BookDocument = HydratedDocument<Book>;

@Schema()
export class Book {
  @Prop({ required: true })
  titulo: string;

  @Prop()
  autor: string;

  @Prop()
  dataDePublicacao: Date;
}

export const BookSchema = SchemaFactory.createForClass(Book);
