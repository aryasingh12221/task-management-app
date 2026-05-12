import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Tasks } from '../core/models/tasks.model';
import { Task as SingleTask } from '../core/models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private apiUrl = `${environment.apiUrl}/tasks`;
  private http = inject(HttpClient);

  createTask(task: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, task);
  }

  getAllTasks(): Observable<Tasks> {
    return this.http.get<Tasks>(this.apiUrl);
  }

  getCompletedTasks(
  page: number,
  limit: number,
  search: string = '',
  priority: string = ''
): Observable<Tasks> {

  let url = `${this.apiUrl}/completed?page=${page}&limit=${limit}`;

  if (search.trim()) {
    url += `&search=${search}`;
  }

  if (priority.trim()) {
    url += `&priority=${priority}`;
  }

  return this.http.get<Tasks>(url);
}

  getPendingTasks(
  page: number,
  limit: number,
  search: string = '',
  priority: string = '',
  sortBy: string = 'deadline',
  order: string = 'asc'
): Observable<Tasks> {

  let url = `${this.apiUrl}/ongoing?page=${page}&limit=${limit}`;

  if (search.trim()) {
    url += `&search=${search}`;
  }

  if (priority.trim()) {
    url += `&priority=${priority}`;
  }

  if (sortBy.trim()) {
    url += `&sortBy=${sortBy}`;
  }

  if (order.trim()) {
    url += `&order=${order}`;
  }

  return this.http.get<Tasks>(url);
}

  getUserTasks(page: number, limit: number): Observable<Tasks> {
    return this.http.get<Tasks>(`${this.apiUrl}/user?page=${page}&limit=${limit}`);
  }

  getTaskById(id: string): Observable<SingleTask> {
    return this.http.get<SingleTask>(`${this.apiUrl}/${id}`);
  }

  updateTask(id: string, task: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, task);
  }

  deleteTask(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  getTaskStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/summary/stats`);
  }

  getTaskActivities(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}/activities`);
  }
}