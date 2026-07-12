package com.assetflow.reports;

public class AuditStatsDTO {

    private long completed;
    private long pending;

    public AuditStatsDTO() {
    }

    public long getCompleted() {
        return completed;
    }

    public void setCompleted(long completed) {
        this.completed = completed;
    }

    public long getPending() {
        return pending;
    }

    public void setPending(long pending) {
        this.pending = pending;
    }
}