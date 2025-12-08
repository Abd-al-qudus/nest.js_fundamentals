import { IsString } from 'class-validator';

export class UserUpdateDto {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  fullname?: string;
}
