package com.assetflow.asset;

import com.assetflow.category.Category;
import com.assetflow.department.Department;
import com.assetflow.employee.Employee;
import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "assets")
public class Asset {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @Column(name = "asset_tag", nullable = false, unique = true)
    private String assetTag;


    @Column(nullable = false)
    private String name;


    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "category_id")
    private Category category;



    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "department_id")
    private Department department;



    @Column(nullable = false)
    private String status = "AVAILABLE";



    @Column(name = "purchase_date")
    private LocalDate purchaseDate;



    @Column(name = "warranty_end")
    private LocalDate warrantyEnd;



    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "assigned_to")
    private Employee assignedTo;



    public Asset(){

    }



    public Long getId() {
        return id;
    }


    public void setId(Long id) {
        this.id = id;
    }


    public String getAssetTag() {
        return assetTag;
    }


    public void setAssetTag(String assetTag) {
        this.assetTag = assetTag;
    }


    public String getName() {
        return name;
    }


    public void setName(String name) {
        this.name = name;
    }


    public Category getCategory() {
        return category;
    }


    public void setCategory(Category category) {
        this.category = category;
    }


    public Department getDepartment() {
        return department;
    }


    public void setDepartment(Department department) {
        this.department = department;
    }


    public String getStatus() {
        return status;
    }


    public void setStatus(String status) {
        this.status = status;
    }


    public LocalDate getPurchaseDate() {
        return purchaseDate;
    }


    public void setPurchaseDate(LocalDate purchaseDate) {
        this.purchaseDate = purchaseDate;
    }


    public LocalDate getWarrantyEnd() {
        return warrantyEnd;
    }


    public void setWarrantyEnd(LocalDate warrantyEnd) {
        this.warrantyEnd = warrantyEnd;
    }


    public Employee getAssignedTo() {
        return assignedTo;
    }


    public void setAssignedTo(Employee assignedTo) {
        this.assignedTo = assignedTo;
    }
}