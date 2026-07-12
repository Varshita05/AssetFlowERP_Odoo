package com.assetflow.employee;

import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Get all employees
    @GetMapping
    public ResponseEntity<ApiResponse<List<Employee>>> getAll() {
        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employees fetched successfully",
                        employeeService.getAll()
                )
        );
    }

    // Get employee by ID
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Employee>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee fetched successfully",
                        employeeService.getById(id)
                )
        );
    }

    // Get employees by department
    @GetMapping("/department/{departmentId}")
    public ResponseEntity<ApiResponse<List<Employee>>> getByDepartment(
            @PathVariable Long departmentId) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employees fetched successfully",
                        employeeService.getByDepartment(departmentId)
                )
        );
    }

    // Create employee
    @PostMapping
    public ResponseEntity<ApiResponse<Employee>> create(
            @RequestBody Employee employee) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee created successfully",
                        employeeService.create(employee)
                )
        );
    }

    // Update employee
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Employee>> update(
            @PathVariable Long id,
            @RequestBody Employee employee) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee updated successfully",
                        employeeService.update(id, employee)
                )
        );
    }

    // Delete employee
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable Long id) {

        employeeService.delete(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee deleted successfully",
                        "ok"
                )
        );
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> health() {
        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee service is running",
                        "ok"
                )
        );
    }
}