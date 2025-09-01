import { IsInt, Min } from "class-validator";

export class RentDTO {
  @IsInt()
  @Min(1)
  songId!: number;

  @IsInt()
  @Min(1)
  days!: number;
}
