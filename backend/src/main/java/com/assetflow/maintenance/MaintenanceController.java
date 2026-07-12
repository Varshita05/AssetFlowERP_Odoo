package com.assetflow.maintenance;

import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance")
public class MaintenanceController {

    private final MaintenanceService service;

    public MaintenanceController(MaintenanceService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Maintenance>>> getAll() {
        return ResponseEntity.ok(
                new ApiResponse<>(true,"Maintenance records fetched",service.getAll())
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Maintenance>> getById(@PathVariable Long id){
        return ResponseEntity.ok(
                new ApiResponse<>(true,"Maintenance fetched",service.getById(id))
        );
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Maintenance>> create(@RequestBody Maintenance maintenance){
        return ResponseEntity.ok(
                new ApiResponse<>(true,"Maintenance created",service.save(maintenance))
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Maintenance>> update(
            @PathVariable Long id,
            @RequestBody Maintenance maintenance){

        return ResponseEntity.ok(
                new ApiResponse<>(true,"Maintenance updated",service.update(id,maintenance))
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable Long id){

        service.delete(id);

        return ResponseEntity.ok(
                new ApiResponse<>(true,"Maintenance deleted","ok")
        );
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<ApiResponse<List<Maintenance>>> byStatus(@PathVariable String status){

        return ResponseEntity.ok(
                new ApiResponse<>(true,"Maintenance fetched",service.getByStatus(status))
        );
    }

    @GetMapping("/asset/{id}")
    public ResponseEntity<ApiResponse<List<Maintenance>>> byAsset(@PathVariable Long id){

        return ResponseEntity.ok(
                new ApiResponse<>(true,"Maintenance fetched",service.getByAsset(id))
        );
    }
}