package com.pulsecity.service;

import com.pulsecity.model.*;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;

@Service
public class RuleEngineService {

    private final SensorRegistryService registryService;
    private final SimpMessagingTemplate messagingTemplate;

    public RuleEngineService(SensorRegistryService registryService, SimpMessagingTemplate messagingTemplate) {
        this.registryService = registryService;
        this.messagingTemplate = messagingTemplate;
    }

    /**
     * Evaluates incoming sensor telemetry against thresholds and dispatches alerts when breached.
     */
    public SensorStatus evaluateTelemetry(SensorNode sensor, double newValue) {
        sensor.setCurrentValue(newValue);
        sensor.setLastUpdated(Instant.now());

        SensorStatus previousStatus = sensor.getStatus();
        SensorStatus calculatedStatus = SensorStatus.NORMAL;

        if (newValue >= sensor.getCriticalThreshold()) {
            calculatedStatus = SensorStatus.CRITICAL;
        } else if (newValue >= sensor.getWarningThreshold()) {
            calculatedStatus = SensorStatus.WARNING;
        }

        sensor.setStatus(calculatedStatus);
        registryService.saveOrUpdateSensor(sensor);

        // Broadcast telemetry to real-time STOMP topic
        TelemetryPayload payload = new TelemetryPayload(
                sensor.getId(),
                sensor.getType(),
                newValue,
                sensor.getUnit(),
                calculatedStatus,
                Instant.now()
        );
        messagingTemplate.convertAndSend("/topic/telemetry", payload);

        // If breached and not already in that status, trigger an immediate alert
        if (calculatedStatus != SensorStatus.NORMAL && calculatedStatus != previousStatus) {
            triggerAlert(sensor, newValue, calculatedStatus);
        }

        return calculatedStatus;
    }

    private void triggerAlert(SensorNode sensor, double value, SensorStatus severity) {
        String msg = String.format("THRESHOLD BREACH: %s detected %s of %.1f %s (Threshold: %.1f %s)",
                severity, sensor.getName(), value, sensor.getUnit(),
                severity == SensorStatus.CRITICAL ? sensor.getCriticalThreshold() : sensor.getWarningThreshold(),
                sensor.getUnit());

        AlertEvent alert = new AlertEvent(
                "alert-" + UUID.randomUUID().toString().substring(0, 8),
                sensor.getId(),
                sensor.getName(),
                sensor.getType(),
                severity,
                value,
                severity == SensorStatus.CRITICAL ? sensor.getCriticalThreshold() : sensor.getWarningThreshold(),
                sensor.getUnit(),
                msg,
                Instant.now(),
                false
        );

        registryService.addAlert(alert);

        // Broadcast alert directly to all subscribed clients
        messagingTemplate.convertAndSend("/topic/alerts", alert);
    }
}
