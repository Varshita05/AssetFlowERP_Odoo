package com.assetflow.reports;

public class DashboardReportDTO {

    private long totalAssets;
    private long allocatedAssets;
    private long availableAssets;
    private long totalEmployees;
    private long totalDepartments;
    private long totalBookings;
    private long totalMaintenance;
    private long totalAudits;

    public DashboardReportDTO() {
    }

    public long getTotalAssets() {
        return totalAssets;
    }

    public void setTotalAssets(long totalAssets) {
        this.totalAssets = totalAssets;
    }

    public long getAllocatedAssets() {
        return allocatedAssets;
    }

    public void setAllocatedAssets(long allocatedAssets) {
        this.allocatedAssets = allocatedAssets;
    }

    public long getAvailableAssets() {
        return availableAssets;
    }

    public void setAvailableAssets(long availableAssets) {
        this.availableAssets = availableAssets;
    }

    public long getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public long getTotalDepartments() {
        return totalDepartments;
    }

    public void setTotalDepartments(long totalDepartments) {
        this.totalDepartments = totalDepartments;
    }

    public long getTotalBookings() {
        return totalBookings;
    }

    public void setTotalBookings(long totalBookings) {
        this.totalBookings = totalBookings;
    }

    public long getTotalMaintenance() {
        return totalMaintenance;
    }

    public void setTotalMaintenance(long totalMaintenance) {
        this.totalMaintenance = totalMaintenance;
    }

    public long getTotalAudits() {
        return totalAudits;
    }

    public void setTotalAudits(long totalAudits) {
        this.totalAudits = totalAudits;
    }
}