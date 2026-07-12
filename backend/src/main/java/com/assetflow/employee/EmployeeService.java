package com.assetflow.employee;

import com.assetflow.department.Department;
import com.assetflow.department.DepartmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    public EmployeeService(EmployeeRepository employeeRepository,
                           DepartmentRepository departmentRepository) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    // Get all employees
    public List<Employee> getAll() {
        return employeeRepository.findAll();
    }

    // Get employee by ID
    public Employee getById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found"));
    }

    // Create employee
    public Employee create(Employee employee) {

        if (employeeRepository.existsByEmail(employee.getEmail())) {
            throw new IllegalArgumentException("Employee email already exists");
        }

        if (employee.getDepartment() != null) {

            Department department = departmentRepository.findById(
                    employee.getDepartment().getId()
            ).orElseThrow(() ->
                    new IllegalArgumentException("Department not found"));

            employee.setDepartment(department);
        }

        return employeeRepository.save(employee);
    }

    // Update employee
    public Employee update(Long id, Employee updatedEmployee) {

        Employee employee = getById(id);

        if (!employee.getEmail().equalsIgnoreCase(updatedEmployee.getEmail())
                && employeeRepository.existsByEmail(updatedEmployee.getEmail())) {
            throw new IllegalArgumentException("Employee email already exists");
        }

        employee.setFullName(updatedEmployee.getFullName());
        employee.setEmail(updatedEmployee.getEmail());
        employee.setPosition(updatedEmployee.getPosition());
        employee.setPhone(updatedEmployee.getPhone());

        if (updatedEmployee.getDepartment() != null) {

            Department department = departmentRepository.findById(
                    updatedEmployee.getDepartment().getId()
            ).orElseThrow(() ->
                    new IllegalArgumentException("Department not found"));

            employee.setDepartment(department);
        }

        return employeeRepository.save(employee);
    }

    // Get employees by department
    public List<Employee> getByDepartment(Long departmentId) {

        if (!departmentRepository.existsById(departmentId)) {
            throw new IllegalArgumentException("Department not found");
        }

        return employeeRepository.findByDepartmentId(departmentId);
    }

    // Delete employee
    public void delete(Long id) {

        Employee employee = getById(id);

        employeeRepository.delete(employee);
    }
}