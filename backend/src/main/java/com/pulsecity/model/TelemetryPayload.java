package com.pulsecity.model;

import java.time.Instant;

public class TelemetryPayload {
    private String sensorId;
    private SensorType type;
    private double value;
    private String unit;
    private SensorStatus status;
    private Instant timestamp;

    public TelemetryPayload() {}

    public TelemetryPayload(String sensorId, SensorType type, double value, String unit, SensorStatus status, Instant timestamp) {
        this.sensorId = sensorId;
        this.type = type;
        this.value = value;
        this.unit = unit;
        this.status = status;
        this.timestamp = timestamp;
    }

    public String getSensorId() { return sensorId; }
    public void setSensorId(String sensorId) { this.sensorId = sensorId; }

    public SensorType getType() { return type; }
    public void setType(SensorType type) { this.type = type; }

    public double getValue() { return value; }
    public void setValue(double value) { this.value = value; }

    public String getUnit() { return unit; }
    public void setUnit(String unit) { this.unit = unit; }

    public SensorStatus getStatus() { return status; }
    public void setStatus(SensorStatus status) { this.status = status; }

    public Instant getTimestamp() { return timestamp; }
    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
}
