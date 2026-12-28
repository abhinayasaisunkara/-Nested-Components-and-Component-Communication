import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../student.model';

// Exercise 1: ChildComponent.
// Exercise 2: receives a student from the parent with @Input.
// Exercise 3: sends the selected student back with @Output + EventEmitter.
@Component({
  selector: 'app-child',
  standalone: true,
  template: `
    <div class="child">
      <h3>Child Component</h3>
      <p>Received from parent: <strong>{{ student.name }}</strong> ({{ student.course }}, Grade {{ student.grade }})</p>
      <button (click)="studentSelected.emit(student)">Send to Parent</button>
    </div>
  `,
  styles: [`
    .child { background: #e3f2fd; padding: 12px 16px; border-radius: 8px; }
    h3 { margin-top: 0; }
  `],
})
export class ChildComponent {
  @Input({ required: true }) student!: Student;
  @Output() studentSelected = new EventEmitter<Student>();
}
