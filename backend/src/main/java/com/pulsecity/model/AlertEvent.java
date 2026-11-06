package com.pulsecity.model;

import java.time.Instant;

public class AlertEvent {
    private String id;
    private String sensorId;
    private String sensorName;
    private SensorType type;
    private SensorStatus severity;
    private double triggeredValue;
    private double thresholdValue;
    private String unit;
    private String message;
    private Instant timestamp;
    private boolean acknowledged;

    public AlertEvent() {}

    public AlertEvent(String id, String sensorId, String sensorName, SensorType type,
                      SensorStatus severity, double triggeredValue, double thresholdValue,
                      String unit, String message, Instant timestamp, boolean acknowledged) {
        this.id = id;
        this.sensorId = sensorId;
        this.sensorName = sensorName;
        this.type = type;
        this.severity = severity;
        this.triggeredValue = triggeredValue;
        this.thresholdValue = thresholdValue;
        this.unit = unit;
        this.message = message;
        this.timestamp = timestamp;
        this.acknowledged = acknowledged;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getSensorId() { return sensorId; }
    public void setSensorId(String sensorId) { this.sensorId = sensorId; }

    public String getSensorName() { return sensorName; }
    public void setSensorName(String sensorName) { this.sensorName = sensorName; }

    public SensorType getType() { return type; }
    public void setType(SensorType type) { this.type = type; }

    public SensorStatus getSeverity() { return severity; }
    public void setSeverity(SensorStatus severity) { this.severity = severity; }

    public double getTriggeredValue() { return triggeredValue; }
    public void setTriggeredValue(double triggeredValue) { this.triggeredValue = triggeredValue; }

    public double getThresholdValue() { return thresholdValue; }
    public void setThresholdValue(double thresholdValue) { this.thresholdValue = thresholdValue; }

    public String getUnit() { return unit; }
    public void setUnit(String unit) { this.unit = unit; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public Instant getTimestamp() { return timestamp; }
    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }

    public boolean isAcknowledged() { return acknowledged; }
    public void setAcknowledged(boolean acknowledged) { this.acknowledged = acknowledged; }
}
