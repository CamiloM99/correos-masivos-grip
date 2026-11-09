export interface EmailRequest {
  readonly destinatario: string;
  readonly asunto: string;
  readonly mensaje: string;
}