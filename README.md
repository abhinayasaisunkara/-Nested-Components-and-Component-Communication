# Nested Components and Component Communication

An Angular lab exercise showing how parent and child components share data using `@Input`, `@Output` and `EventEmitter`.

## Output

![Application output](image.png)

## Exercises

| Exercise | Task | Where |
|---|---|---|
| 1 | Create `ParentComponent` and `ChildComponent` | `src/app/parent/`, `src/app/child/` |
| 2 | Pass student information from parent to child using `@Input` | `ChildComponent` receives `[student]` |
| 3 | Send the selected student from child to parent using `@Output` and `EventEmitter` | "Send to Parent" button emits `studentSelected` |
| 4 | Create a reusable `StudentCard` component | `src/app/student-card/` |
| 5 | Display multiple student cards from the parent | Parent loops over students with `@for` |

## How it works

**Parent to child (`@Input`)**

```html
<app-child [student]="students[0]" (studentSelected)="onSelect($event)"></app-child>
```

```ts
@Input({ required: true }) student!: Student;
```

**Child to parent (`@Output` + `EventEmitter`)**

```ts
@Output() studentSelected = new EventEmitter<Student>();
```

```html
<button (click)="studentSelected.emit(student)">Send to Parent</button>
```

The parent's `onSelect()` method stores the student and shows it in the "Selected Student" box.

**Reusable student cards**

```html
@for (s of students; track s.id) {
  <app-student-card
    [student]="s"
    [isSelected]="selectedStudent?.id === s.id"
    (selected)="onSelect($event)">
  </app-student-card>
}
```

## Project structure

```
src/app/
├── app.component.ts
├── student.model.ts
├── parent/parent.component.ts
├── child/child.component.ts
└── student-card/student-card.component.ts
```

## How to run

1. Install [Node.js](https://nodejs.org) (LTS).
2. In the project folder, run:
   ```
   npm install
   npm start
   ```
3. Open http://localhost:4200 in your browser.
