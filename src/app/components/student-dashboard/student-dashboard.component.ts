import { Component, OnInit } from '@angular/core';
import { Student } from '../../interfaces/student';
import { StudentService } from '../../services/student.service';
import { Subscription } from 'rxjs';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
})
export class StudentDashboardComponent implements OnInit {

  private studentSub: Subscription | undefined;
  studentForm!: FormGroup;
  students: Student[] = [];
  name: string = '';
  subject: string = 'Mathematics';
  marks: number = 0;
  subjects: string[] = ['Mathematics', 'Physics', 'Chemistry', 'History', 'Biology'];

  constructor(private studentService: StudentService) {}
  
  ngOnInit(): void {

    this.studentForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      subject: new FormControl('Mathematics', Validators.required),
      marks: new FormControl(0, [Validators.required, Validators.min(0), Validators.max(100)])
    });

    this.studentSub = this.studentService.getStudents().subscribe({
      next: (data) => this.students = data,
      error: (err) => console.error('Failed to load students', err)
    });
  }

  ngOnDestroy(): void {
    if (this.studentSub) {
      this.studentSub.unsubscribe();
    }
  }

  totalStudents(): number {
    return this.students.length;
  }

  passStudents(): number {
    return this.students.filter(s => s.result === 'pass').length;
  }

  failStudents(): number {
    return this.totalStudents() - this.passStudents();
  }

  addGrade(): void {
    if (this.studentForm.invalid) return; 

    const formValues = this.studentForm.value; 

    const newStudent: Student = {
      name: formValues.name,
      subject: formValues.subject,
      marks: formValues.marks,
      result: formValues.marks >= 25 ? 'pass' : 'fail'
    };

    this.students.push(newStudent);
    this.studentForm.reset({ subject: 'Mathematics', marks: 0 });
  }

}