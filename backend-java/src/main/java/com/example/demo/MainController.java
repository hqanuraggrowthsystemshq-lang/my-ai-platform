package com.example.demo;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class MainController {

    private final RestClient restClient = RestClient.create();

    @PostMapping("/process")
    public Map<String, Object> processData(@RequestBody Map<String, String> payload) {
        String userText = payload.get("text");

        String rawResponse = restClient.post()
                .uri("https://hook.eu1.make.com/ehrnow4hsgtwkto718t8ckfp9wyfh4oa")

                .contentType(MediaType.APPLICATION_JSON)
                .body(Map.of("text", userText))
                .retrieve()
                .body(String.class);

        return Map.of("reply", rawResponse);
    }
}
