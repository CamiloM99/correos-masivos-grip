package com.sena.correos.controller;

import com.sena.correos.dtos.EmailRequest;

import com.sena.correos.servicies.EmailService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/email")
@CrossOrigin(origins = "http://localhost:4200") // Habilita la conexión con Angular
public class EmailController {

    private final EmailService emailService;

    public EmailController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/enviar")
    public ResponseEntity<String> enviar(@RequestBody EmailRequest request) {

        boolean exito = emailService.enviarCorreo(
                request.getDestinatario(),
                request.getAsunto(),
                request.getMensaje()
        );

        if (exito) {
            return ResponseEntity.ok("{\"mensaje\": \"Petición de correo enviada \"}");
        } else {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("{\"error\": \"Hubo un fallo al intentar enviar el correo\"}");
        }
    }
}
