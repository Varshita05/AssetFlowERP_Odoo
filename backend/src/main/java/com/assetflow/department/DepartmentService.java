package com.assetflow.department;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    // Get all departments
    public List<Department> getAll() {
        return departmentRepository.findAll();
    }

    // Get department by ID
    public Department getById(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Department not found"));
    }

    // Create department
    public Department create(Department department) {

        if (departmentRepository.existsByNameIgnoreCase(department.getName())) {
            throw new IllegalArgumentException("Department already exists");
        }

        return departmentRepository.save(department);
    }

    // Update department
    public Department update(Long id, Department updatedDepartment) {

        Department department = getById(id);

        if (!department.getName().equalsIgnoreCase(updatedDepartment.getName())
                && departmentRepository.existsByNameIgnoreCase(updatedDepartment.getName())) {
            throw new IllegalArgumentException("Department name already exists");
        }

        department.setName(updatedDepartment.getName());
        department.setDescription(updatedDepartment.getDescription());

        return departmentRepository.save(department);
    }

    // Delete department
    public void delete(Long id) {

        Department department = getById(id);

        // Later we'll also check if employees/assets are assigned here

        departmentRepository.delete(department);
    }
}