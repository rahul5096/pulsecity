package com.pulsecity.controller;

import com.pulsecity.model.AlertEvent;
import com.pulsecity.service.SensorRegistryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/alerts")
public class AlertController {

    private final SensorRegistryService registryService;

    public AlertController(SensorRegistryService registryService) {
        this.registryService = registryService;
    }

    @GetMapping
    public ResponseEntity<List<AlertEvent>> getAlerts(@RequestParam(defaultValue = "50") int limit) {
        return ResponseEntity.ok(registryService.getRecentAlerts(limit));
    }

    @PostMapping("/{id}/ack")
    public ResponseEntity<?> acknowledgeAlert(@PathVariable String id) {
        boolean acknowledged = registryService.acknowledgeAlert(id);
        if (acknowledged) {
            return ResponseEntity.ok(Map.of("success", true, "message", "Alert acknowledged"));
        }
        return ResponseEntity.notFound().build();
    }
}
