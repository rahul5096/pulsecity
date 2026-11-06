package com.pulsecity.controller;

import com.pulsecity.model.SensorNode;
import com.pulsecity.service.SensorRegistryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sensors")
public class SensorController {

    private final SensorRegistryService registryService;

    public SensorController(SensorRegistryService registryService) {
        this.registryService = registryService;
    }

    @GetMapping
    public ResponseEntity<List<SensorNode>> getAllSensors() {
        return ResponseEntity.ok(registryService.getAllSensors());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getSensorById(@PathVariable String id) {
        return registryService.getSensorById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<SensorNode> createSensor(@RequestBody SensorNode sensor) {
        SensorNode created = registryService.saveOrUpdateSensor(sensor);
        return ResponseEntity.ok(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateThresholds(@PathVariable String id, @RequestBody SensorNode updated) {
        return registryService.getSensorById(id).map(sensor -> {
            sensor.setName(updated.getName());
            sensor.setWarningThreshold(updated.getWarningThreshold());
            sensor.setCriticalThreshold(updated.getCriticalThreshold());
            registryService.saveOrUpdateSensor(sensor);
            return ResponseEntity.ok(sensor);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteSensor(@PathVariable String id) {
        boolean deleted = registryService.deleteSensor(id);
        return deleted ? ResponseEntity.ok(true) : ResponseEntity.notFound().build();
    }
}
