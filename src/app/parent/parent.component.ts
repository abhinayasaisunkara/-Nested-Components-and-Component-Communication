import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { StudentCardComponent } from '../student-card/student-card.component';
import { Student } from '../student.model';

// Exercise 1: ParentComponent (nests ChildComponent and StudentCardComponent).
// Exercise 5: renders multiple student cards.
@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent, StudentCardComponent],
  template: `
    <div class="page">
      <h2>Parent Component</h2>

      <section>
        <h3>Exercises 2 and 3: Parent and Child</h3>
        <app-child [student]="students[0]" (studentSelected)="onSelect($event)"></app-child>
      </section>

      <section>
        <h3>Exercises 4 and 5: Student Cards</h3>
        <div class="cards">
          @for (s of students; track s.id) {
            <app-student-card
              [student]="s"
              [isSelected]="selectedStudent?.id === s.id"
              (selected)="onSelect($event)">
            </app-student-card>
          }
        </div>
      </section>

      <section class="result">
        <h3>Selected Student (received from child)</h3>
        @if (selectedStudent) {
          <p>{{ selectedStudent.name }} - {{ selectedStudent.course }} - Grade {{ selectedStudent.grade }}</p>
        } @else {
          <p>No student selected yet.</p>
        }
      </section>
    </div>
  `,
  styles: [`
    .page { padding: 20px; max-width: 900px; margin: 0 auto; }
    section { margin-bottom: 24px; }
    .cards { display: flex; flex-wrap: wrap; gap: 16px; }
    .result { background: #e8f5e9; padding: 8px 16px; border-radius: 8px; }
  `],
})
export class ParentComponent {
  students: Student[] = [
    { id: 1, name: 'Asha Rao', course: 'Computer Science', grade: 'A' },
    { id: 2, name: 'Ravi Kumar', course: 'Electronics', grade: 'B+' },
    { id: 3, name: 'Meena Iyer', course: 'Mathematics', grade: 'A-' },
    { id: 4, name: 'John David', course: 'Physics', grade: 'B' },
  ];

  selectedStudent: Student | null = null;

  onSelect(student: Student): void {
    this.selectedStudent = student;
  }
}
