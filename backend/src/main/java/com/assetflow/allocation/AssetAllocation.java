package com.assetflow.allocation;

import com.assetflow.asset.Asset;
import com.assetflow.employee.Employee;
import jakarta.persistence.*;

import java.time.LocalDate;


@Entity
@Table(name = "asset_allocation")
public class AssetAllocation {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;



    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "asset_id", nullable = false)
    private Asset asset;



    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "employee_id")
    private Employee employee;



    @Column(name = "allocated_from")
    private LocalDate allocatedFrom;



    @Column(name = "allocated_to")
    private LocalDate allocatedTo;



    @Column(nullable = false)
    private String status = "ACTIVE";



    public AssetAllocation(){

    }



    public Long getId() {
        return id;
    }


    public void setId(Long id) {
        this.id = id;
    }


    public Asset getAsset() {
        return asset;
    }


    public void setAsset(Asset asset) {
        this.asset = asset;
    }


    public Employee getEmployee() {
        return employee;
    }


    public void setEmployee(Employee employee) {
        this.employee = employee;
    }


    public LocalDate getAllocatedFrom() {
        return allocatedFrom;
    }


    public void setAllocatedFrom(LocalDate allocatedFrom) {
        this.allocatedFrom = allocatedFrom;
    }


    public LocalDate getAllocatedTo() {
        return allocatedTo;
    }


    public void setAllocatedTo(LocalDate allocatedTo) {
        this.allocatedTo = allocatedTo;
    }


    public String getStatus() {
        return status;
    }


    public void setStatus(String status) {
        this.status = status;
    }

}