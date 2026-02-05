import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // Must have this
import { map, Observable } from 'rxjs';
import { Student } from '../interfaces/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private studentUrl = 'assets/data.json';

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.studentUrl);
  }

}
