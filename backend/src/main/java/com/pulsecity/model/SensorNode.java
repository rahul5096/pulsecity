package com.pulsecity.model;

import java.time.Instant;

public class SensorNode {
    private String id;
    private String name;
    private SensorType type;
    private double latitude;
    private double longitude;
    private double warningThreshold;
    private double criticalThreshold;
    private double currentValue;
    private String unit;
    private SensorStatus status;
    private Instant lastUpdated;

    public SensorNode() {}

    public SensorNode(String id, String name, SensorType type, double latitude, double longitude,
                      double warningThreshold, double criticalThreshold, double currentValue,
                      String unit, SensorStatus status, Instant lastUpdated) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.latitude = latitude;
        this.longitude = longitude;
        this.warningThreshold = warningThreshold;
        this.criticalThreshold = criticalThreshold;
        this.currentValue = currentValue;
        this.unit = unit;
        this.status = status;
        this.lastUpdated = lastUpdated;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public SensorType getType() { return type; }
    public void setType(SensorType type) { this.type = type; }

    public double getLatitude() { return latitude; }
    public void setLatitude(double latitude) { this.latitude = latitude; }

    public double getLongitude() { return longitude; }
    public void setLongitude(double longitude) { this.longitude = longitude; }

    public double getWarningThreshold() { return warningThreshold; }
    public void setWarningThreshold(double warningThreshold) { this.warningThreshold = warningThreshold; }

    public double getCriticalThreshold() { return criticalThreshold; }
    public void setCriticalThreshold(double criticalThreshold) { this.criticalThreshold = criticalThreshold; }

    public double getCurrentValue() { return currentValue; }
    public void setCurrentValue(double currentValue) { this.currentValue = currentValue; }

    public String getUnit() { return unit; }
    public void setUnit(String unit) { this.unit = unit; }

    public SensorStatus getStatus() { return status; }
    public void setStatus(SensorStatus status) { this.status = status; }

    public Instant getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(Instant lastUpdated) { this.lastUpdated = lastUpdated; }
}
