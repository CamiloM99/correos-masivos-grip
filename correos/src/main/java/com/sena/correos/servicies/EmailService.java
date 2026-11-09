package com.sena.correos.servicies;

import com.sendgrid.Method;
import com.sendgrid.Request;
import com.sendgrid.Response;
import com.sendgrid.SendGrid;
import com.sendgrid.helpers.mail.Mail;
import com.sendgrid.helpers.mail.objects.Content;
import com.sendgrid.helpers.mail.objects.Email;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.io.IOException;
import java.util.Map;

@Service
public class EmailService {

    @Value("${worker.url}")
    private String workerUrl;

    @Value("${worker.token}")
    private String workerToken;

    private final RestClient restClient = RestClient.create();

    public boolean enviarCorreo(String destinatario, String asunto, String textoMensaje) {
        try {
            restClient.post()
                    .uri(workerUrl)
                    .header("X-Auth-Token", workerToken)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of(
                            "destinatario", destinatario,
                            "asunto", asunto,
                            "mensaje", textoMensaje))
                    .retrieve()
                    .toBodilessEntity();
            return true;
        } catch (Exception ex) {
            System.err.println("Error llamando al Worker: " + ex.getMessage());
            return false;
        }
    }
}
