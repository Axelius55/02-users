import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDate, IsDateString, IsEmail, IsInt, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateUserDto {

    @ApiProperty({
        name: "id",
        type: Number,
        description: "Es el ID del usuario",
        required: true
    })
    @IsNumber()
    @IsInt()
    @IsNotEmpty()
    id: number;

    @ApiProperty({
        name: "name",
        type: String,
        description: "El nombre del usuario",
        required: true,
    })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({
        name: "Correo electrónico",
        type: String,
        description: "Su dirección de correo",
        required: true
    })
    @IsString()
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({
        name: "birthdate",
        type: Date,
        description: "Su fecha de nacimiento",
        required: false
    })
    @IsDate()
    @IsNotEmpty()
    @Type(() => Date)
    birthDate: Date;


}