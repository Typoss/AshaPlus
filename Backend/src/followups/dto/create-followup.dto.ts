import { IsNotEmpty, IsString } from 'class-validator';

export class CreateFollowupDto {
  @IsNotEmpty({ message: 'Assigned ASHA ID is required' })
  @IsString()
  assignedToAshaId: string;

  @IsNotEmpty({ message: 'Note is required' })
  @IsString()
  note: string;
}
