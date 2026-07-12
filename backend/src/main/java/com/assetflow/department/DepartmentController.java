package com.assetflow.department;

import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {

    private final DepartmentService departmentService;

    public DepartmentController(DepartmentService departmentService) {
        this.departmentService = departmentService;
    }

    // Get all departments
    @GetMapping
    public ResponseEntity<ApiResponse<List<Department>>> getAll() {
        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Departments fetched successfully",
                        departmentService.getAll()
                )
        );
    }

    // Get department by ID
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Department>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department fetched successfully",
                        departmentService.getById(id)
                )
        );
    }

    // Create department
    @PostMapping
    public ResponseEntity<ApiResponse<Department>> create(
            @RequestBody Department department) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department created successfully",
                        departmentService.create(department)
                )
        );
    }

    // Update department
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Department>> update(
            @PathVariable Long id,
            @RequestBody Department department) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department updated successfully",
                        departmentService.update(id, department)
                )
        );
    }

    // Delete department
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable Long id) {

        departmentService.delete(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department deleted successfully",
                        "ok"
                )
        );
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> health() {
        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department service is running",
                        "ok"
                )
        );
    }
}