import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class CreateAdoptionRequestDto {

  @ApiProperty({ example: '3fa85f64-5717-4562-b3fc-2c963f66afa6', description: 'UUID del usuario' })
  @IsUUID()
  userId: string;

  @ApiProperty({ example: '3fa85f64-5717-4562-b3fc-2c963f66afa6', description: 'UUID del animal (debe estar en estado disponible)' })
  @IsUUID()
  animalId: string;

  @ApiPropertyOptional({ example: 'Tengo patio grande y experiencia con perros' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  message?: string;
}
