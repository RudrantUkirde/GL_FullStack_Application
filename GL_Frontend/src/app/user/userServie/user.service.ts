import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

const BASE_URL=environment.apiUrl;

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  //Get all entries 
  getPagedEntries(page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<any>(BASE_URL+"entries/getAllEntries", { params });
  }

  //Get current user email
  me(){
    return this.http.get<{email:string}>(BASE_URL+"auth/me");
  }

  //Post New Entry
  postNewEntry(formData:FormData):Observable<any>{

    return this.http.post<any>(BASE_URL+"entries/newEntry",formData,{ observe: 'response', responseType: 'text'as 'json' });

  }
}
