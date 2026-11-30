import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout } from 'rxjs';
import { EmailRequest } from './interfaces';

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  private readonly http: HttpClient = inject(HttpClient);

  private readonly apiUrl: string =
    'https://correos-masivos-grip-production.up.railway.app/api/email/enviar';

  private readonly timeoutMs: number = 15000;

  enviarCorreo(datos: EmailRequest): Observable<string> {
    return this.http
      .post(this.apiUrl, datos, { responseType: 'text' })
      .pipe(timeout(this.timeoutMs));
  }
}
