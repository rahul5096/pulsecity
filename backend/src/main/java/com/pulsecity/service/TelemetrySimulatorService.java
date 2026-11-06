package com.pulsecity.service;

import com.pulsecity.model.SensorNode;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;

@Service
public class TelemetrySimulatorService {

    private final SensorRegistryService registryService;
    private final RuleEngineService ruleEngineService;
    private final Random random = new Random();
    private boolean simulationActive = true;

    public TelemetrySimulatorService(SensorRegistryService registryService, RuleEngineService ruleEngineService) {
        this.registryService = registryService;
        this.ruleEngineService = ruleEngineService;
    }

    public boolean isSimulationActive() {
        return simulationActive;
    }

    public void setSimulationActive(boolean active) {
        this.simulationActive = active;
    }

    /**
     * Periodic telemetry tick: every 3.5 seconds generates realistic micro-fluctuations.
     * Simulates natural water level shifts, air quality changes, and heat.
     */
    @Scheduled(fixedRate = 3500)
    public void generateTelemetryTick() {
        if (!simulationActive) return;

        List<SensorNode> sensors = registryService.getAllSensors();
        for (SensorNode sensor : sensors) {
            double current = sensor.getCurrentValue();
            double fluctuation;

            switch (sensor.getType()) {
                case FLOOD_WATER_LEVEL:
                    // Simulated water level change (-1.5 to +2.5 cm)
                    fluctuation = (random.nextDouble() * 4.0) - 1.5;
                    break;
                case AIR_QUALITY_INDEX:
                    // Simulated AQI variation (-5 to +6 AQI)
                    fluctuation = (random.nextDouble() * 11.0) - 5.0;
                    break;
                case TEMPERATURE:
                    // Simulated Temp fluctuation (-0.4 to +0.4 C)
                    fluctuation = (random.nextDouble() * 0.8) - 0.4;
                    break;
                case GRID_ENERGY_LOAD:
                default:
                    // Grid load fluctuation (-10 to +12 kW)
                    fluctuation = (random.nextDouble() * 22.0) - 10.0;
                    break;
            }

            double updatedValue = Math.max(0, Math.round((current + fluctuation) * 10.0) / 10.0);
            ruleEngineService.evaluateTelemetry(sensor, updatedValue);
        }
    }

    /**
     * Emergency drill: force injects a sudden extreme flood or hazard surge.
     */
    public void triggerEmergencyDrill(String sensorId) {
        registryService.getSensorById(sensorId).ifPresent(sensor -> {
            double surgeValue = sensor.getCriticalThreshold() + (random.nextDouble() * 15.0) + 5.0;
            ruleEngineService.evaluateTelemetry(sensor, Math.round(surgeValue * 10.0) / 10.0);
        });
    }
}
