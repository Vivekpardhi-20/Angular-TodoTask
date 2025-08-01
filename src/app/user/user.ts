import { Component,computed,EventEmitter,Input,Output,output} from '@angular/core';
import { type UserComponent } from './user.model';

// type UserComponent = {
//     id:string;
//     avatar:string;
//     name:string;
//   };

@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
  @Input({required:true}) user!: UserComponent;
  @Input({required:true}) selected!: boolean
  @Output() select=new EventEmitter();
  

  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }

  onSelectUser(){
    this.select.emit(this.user.id);

  }

}
