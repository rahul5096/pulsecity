package com.pulsecity.service;

import com.pulsecity.model.*;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;

@Service
public class SensorRegistryService {

    private final Map<String, SensorNode> sensorMap = new ConcurrentHashMap<>();
    private final List<AlertEvent> alertHistory = new CopyOnWriteArrayList<>();

    public SensorRegistryService() {
        seedInitialSensors();
    }

    public List<SensorNode> getAllSensors() {
        return new ArrayList<>(sensorMap.values());
    }

    public Optional<SensorNode> getSensorById(String id) {
        return Optional.ofNullable(sensorMap.get(id));
    }

    public SensorNode saveOrUpdateSensor(SensorNode sensor) {
        sensor.setLastUpdated(Instant.now());
        sensorMap.put(sensor.getId(), sensor);
        return sensor;
    }

    public boolean deleteSensor(String id) {
        return sensorMap.remove(id) != null;
    }

    public void addAlert(AlertEvent alert) {
        alertHistory.add(0, alert);
        if (alertHistory.size() > 200) {
            alertHistory.remove(alertHistory.size() - 1);
        }
    }

    public List<AlertEvent> getRecentAlerts(int limit) {
        int toIndex = Math.min(limit, alertHistory.size());
        return new ArrayList<>(alertHistory.subList(0, toIndex));
    }

    public boolean acknowledgeAlert(String alertId) {
        for (AlertEvent alert : alertHistory) {
            if (alert.getId().equals(alertId)) {
                alert.setAcknowledged(true);
                return true;
            }
        }
        return false;
    }

    private void seedInitialSensors() {
        // Seed Realistic Smart City & Flood Sensors
        SensorNode flood1 = new SensorNode(
                "sensor-flood-01",
                "Mithi River Water Level Sensor A",
                SensorType.FLOOD_WATER_LEVEL,
                19.0657, 72.8722,
                70.0, 90.0, 45.2, "cm",
                SensorStatus.NORMAL, Instant.now()
        );

        SensorNode flood2 = new SensorNode(
                "sensor-flood-02",
                "Metro Underpass Drainage Gauge",
                SensorType.FLOOD_WATER_LEVEL,
                19.1136, 72.8697,
                60.0, 85.0, 58.6, "cm",
                SensorStatus.NORMAL, Instant.now()
        );

        SensorNode aqi1 = new SensorNode(
                "sensor-aqi-01",
                "Industrial Corridor Air Quality Monitor",
                SensorType.AIR_QUALITY_INDEX,
                19.0176, 72.8561,
                150.0, 250.0, 110.0, "AQI",
                SensorStatus.NORMAL, Instant.now()
        );

        SensorNode aqi2 = new SensorNode(
                "sensor-aqi-02",
                "Central Business District Clean Air Node",
                SensorType.AIR_QUALITY_INDEX,
                18.9220, 72.8347,
                100.0, 200.0, 68.0, "AQI",
                SensorStatus.NORMAL, Instant.now()
        );

        SensorNode temp1 = new SensorNode(
                "sensor-temp-01",
                "Urban Heat Island Station - North",
                SensorType.TEMPERATURE,
                19.1860, 72.8485,
                38.0, 42.0, 31.5, "°C",
                SensorStatus.NORMAL, Instant.now()
        );

        SensorNode grid1 = new SensorNode(
                "sensor-grid-01",
                "Substation 4B High-Tension Grid Load",
                SensorType.GRID_ENERGY_LOAD,
                19.0760, 72.8777,
                400.0, 480.0, 320.0, "kW",
                SensorStatus.NORMAL, Instant.now()
        );

        sensorMap.put(flood1.getId(), flood1);
        sensorMap.put(flood2.getId(), flood2);
        sensorMap.put(aqi1.getId(), aqi1);
        sensorMap.put(aqi2.getId(), aqi2);
        sensorMap.put(temp1.getId(), temp1);
        sensorMap.put(grid1.getId(), grid1);
    }
}
