import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { App } from './app';
import { HeaderComponent } from './header/header';
import { User } from './user/user';
import { Tasks } from "./tasks/tasks";
import { Card } from './shared/card/card';
import { NewTask } from './tasks/new-task/new-task';
import { Task } from './tasks/task/task';
import { FormsModule } from '@angular/forms';

 
@NgModule({
  declarations: [App,HeaderComponent,User,Card,Tasks,NewTask,Task],
  imports: [BrowserModule,FormsModule],
  bootstrap: [App]
})
export class AppModule{
 
}
 
