import { IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateBookDto {
  @IsString()
  readonly titulo: string;

  @IsString()
  @IsOptional()
  readonly autor?: string;

  @IsDateString()
  @IsOptional()
  readonly dataDePublicacao?: string;
}