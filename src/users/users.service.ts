import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private _users: CreateUserDto[];

  constructor() {
    this._users = [];
  }

  create(createUserDto: CreateUserDto) {
    const userFound = this._users.find((u) => u.id === createUserDto.id);
    if (!userFound) {
      this._users.push(createUserDto);
      console.log(this._users);
      return true;
    }
    return false;
  }

  findAll() {
    return this._users;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  getUsersByBirthDate(start: Date, end: Date) {
    console.log(start);
    console.log(end);

    if (start && end) {
      return this._users.filter(
        (u) =>
          u.birthDate.getTime() >= start.getTime() &&
          u.birthDate.getTime() <= end.getTime(),
      );
    } else if (start && !end) {
      return this._users.filter(
        (u) => u.birthDate.getTime() >= start.getTime(),
      );
    } else if (!start && end) {
      return this._users.filter((u) => u.birthDate.getTime() <= end.getTime());
    } else {
      return this._users;
    }
  }

  updateUser(user: CreateUserDto) {
    const userAdded = this.create(user);
    if (!userAdded) {
      const index = this._users.findIndex((u) => u.id == user.id);
      this._users[index] = user;
    }
    return true;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    const index = this._users.findIndex(u => u.id == id);
    if(index != -1){
      this._users.splice(index, 1);
      return true;
    }
    return false;
  }
}
