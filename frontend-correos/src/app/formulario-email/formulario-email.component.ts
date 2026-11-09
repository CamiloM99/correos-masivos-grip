import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmailService } from '../email.service';
import { EmailRequest, EmailResponse } from '../interfaces';

@Component({
  selector: 'app-formulario-email',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-email.component.html',
  styleUrl: './formulario-email.component.css',
})
export class FormularioEmailComponent {
  private readonly emailService: EmailService = inject(EmailService);

  protected readonly emailData = signal<EmailRequest>({
    destinatario: '',
    asunto: '',
    mensaje: '',
  });

  protected readonly cargando = signal<boolean>(false);
  protected readonly exito = signal<string | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly enviado = signal<boolean>(false);

  protected actualizarDestinatario(valor: string): void {
    this.emailData.update((d) => ({ ...d, destinatario: valor }));
  }

  protected actualizarAsunto(valor: string): void {
    this.emailData.update((d) => ({ ...d, asunto: valor }));
  }

  protected actualizarMensaje(valor: string): void {
    this.emailData.update((d) => ({ ...d, mensaje: valor }));
  }

  protected formularioValido(): boolean {
    const { destinatario, asunto, mensaje } = this.emailData();
    return (
      destinatario.trim().length > 0 &&
      this.emailValido(destinatario) &&
      asunto.trim().length > 0 &&
      mensaje.trim().length > 0
    );
  }

  protected enviar(): void {
    if (this.cargando() || !this.formularioValido()) {
      return;
    }

    this.cargando.set(true);
    this.exito.set(null);
    this.error.set(null);

    this.emailService.enviarCorreo(this.emailData()).subscribe({
      next: (respuesta: string): void => {
        const parseada: EmailResponse = this.parsearRespuesta(respuesta);
        this.exito.set(parseada.mensaje ?? 'Correo enviado correctamente.');
        this.enviado.set(true);
        this.emailData.set({ destinatario: '', asunto: '', mensaje: '' });
        this.cargando.set(false);
      },
      error: (err: unknown): void => {
        const mensaje: string = this.extraerError(err);
        this.error.set(mensaje);
        this.cargando.set(false);
      },
    });
  }

  protected reiniciar(): void {
    this.exito.set(null);
    this.error.set(null);
    this.enviado.set(false);
    this.emailData.set({ destinatario: '', asunto: '', mensaje: '' });
  }

  private emailValido(valor: string): boolean {
    const patron: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patron.test(valor.trim());
  }

  private parsearRespuesta(respuesta: string): EmailResponse {
    try {
      const parsed: unknown = JSON.parse(respuesta);
      if (typeof parsed === 'object' && parsed !== null) {
        const obj: Record<string, unknown> = parsed as Record<string, unknown>;
        return {
          mensaje: typeof obj['mensaje'] === 'string' ? obj['mensaje'] : undefined,
          error: typeof obj['error'] === 'string' ? obj['error'] : undefined,
        };
      }
      return {};
    } catch {
      return {};
    }
  }

  private extraerError(err: unknown): string {
    if (typeof err === 'object' && err !== null && 'status' in err) {
      const status: unknown = (err as { status: unknown }).status;
      if (status === 0) {
        return 'No se pudo conectar con el servidor. Verifica que el backend esté activo.';
      }
      if (typeof status === 'number' && status >= 500) {
        return 'El servidor no pudo enviar el correo. Intenta nuevamente.';
      }
    }
    return 'Ocurrió un error al enviar el correo. Intenta nuevamente.';
  }
}