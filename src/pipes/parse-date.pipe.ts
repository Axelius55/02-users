
import { PipeTransform, Injectable } from '@nestjs/common';

@Injectable()
export class ParseDate implements PipeTransform {
  transform(value: string) {

    const date = new Date(value);

    if(isNaN(date.getTime())){
        return null;
    }

    return date;
  }
}
