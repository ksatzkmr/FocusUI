import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'classify',
  standalone: true
})
export class ClassifyPipe implements PipeTransform {

  transform(val: number): string {
    //const val = parseInt(value);
    if (val < 500)
      return "Class A " + val;
    else
      return "Class B " + val;
  }

}
