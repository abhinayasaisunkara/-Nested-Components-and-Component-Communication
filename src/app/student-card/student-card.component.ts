import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../student.model';

// Exercise 4: reusable card. Data in via @Input, selection out via @Output.
@Component({
  selector: 'app-student-card',
  standalone: true,
  template: `
    <div class="card" [class.selected]="isSelected">
      <h3>{{ student.name }}</h3>
      <p>Course: {{ student.course }}</p>
      <p>Grade: {{ student.grade }}</p>
      <button (click)="selected.emit(student)">Select</button>
    </div>
  `,
  styles: [`
    .card { background: #fff; border: 2px solid #ddd; border-radius: 8px; padding: 12px 16px; width: 200px; }
    .card.selected { border-color: #1976d2; }
    h3 { margin: 0 0 8px; }
    p { margin: 4px 0; }
    button { margin-top: 8px; cursor: pointer; }
  `],
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
  @Input() isSelected = false;
  @Output() selected = new EventEmitter<Student>();
}
