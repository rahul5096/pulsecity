package com.pulsecity.controller;

import com.pulsecity.service.TelemetrySimulatorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/simulation")
public class SimulationController {

    private final TelemetrySimulatorService simulatorService;

    public SimulationController(TelemetrySimulatorService simulatorService) {
        this.simulatorService = simulatorService;
    }

    @PostMapping("/toggle")
    public ResponseEntity<?> toggleSimulation(@RequestParam boolean active) {
        simulatorService.setSimulationActive(active);
        return ResponseEntity.ok(Map.of("simulationActive", simulatorService.isSimulationActive()));
    }

    @PostMapping("/drill/{sensorId}")
    public ResponseEntity<?> triggerDrill(@PathVariable String sensorId) {
        simulatorService.triggerEmergencyDrill(sensorId);
        return ResponseEntity.ok(Map.of("success", true, "message", "Emergency surge drill triggered on " + sensorId));
    }
}
