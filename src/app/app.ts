import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('practice');

  name: string = '';
  age: number = 0;
  editIndex: number = -1;   // -1 means add mode

  Students: { name: string; age: number }[] = [];

  addStudent() {

    // validation
    if (this.name === '' || this.age === 0) {
      return;
    }

    if (this.editIndex === -1) {
      // ADD
      this.Students.push({
        name: this.name,
        age: this.age
      });
    } else {
      // UPDATE
      this.Students[this.editIndex] = {
        name: this.name,
        age: this.age
      };
      this.editIndex = -1;
    }

    // clear inputs
    this.name = '';
    this.age = 0;
  }

  deleteStudent(index: number) {
    this.Students.splice(index, 1);
  }

  editStudents(index: number) {
    this.name = this.Students[index].name;
    this.age = this.Students[index].age;
    this.editIndex = index;
  }
}
