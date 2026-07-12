package com.assetflow.reports;

public class AllocationStatsDTO {

    private long active;
    private long returned;

    public AllocationStatsDTO() {
    }

    public long getActive() {
        return active;
    }

    public void setActive(long active) {
        this.active = active;
    }

    public long getReturned() {
        return returned;
    }

    public void setReturned(long returned) {
        this.returned = returned;
    }
}