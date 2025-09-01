import { IsString, IsOptional, IsInt, Min } from "class-validator";

export class CreateSongDTO {
  @IsString()
  title!: string;

  @IsString()
  artist!: string;

  @IsOptional()
  @IsString()
  album?: string;

  @IsOptional()
  @IsString()
  genre?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  durationSec?: number;
}
