package com.assetflow.reports;

public class DepartmentAssetDTO {

    private String department;
    private long count;

    public DepartmentAssetDTO() {
    }

    public DepartmentAssetDTO(String department, long count) {
        this.department = department;
        this.count = count;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public long getCount() {
        return count;
    }

    public void setCount(long count) {
        this.count = count;
    }
}