package com.assetflow.maintenance;

import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance")
public class MaintenanceController {
    private final MaintenanceService maintenanceService;

    public MaintenanceController(MaintenanceService maintenanceService) {
        this.maintenanceService = maintenanceService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Maintenance>>> getAll() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Maintenance items fetched", maintenanceService.getAll()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Maintenance>> create(@RequestBody Maintenance maintenance) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Maintenance item created", maintenanceService.save(maintenance)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable Long id) {
        maintenanceService.delete(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Maintenance item deleted", "ok"));
    }
}
