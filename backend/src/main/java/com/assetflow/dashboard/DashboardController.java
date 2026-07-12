package com.assetflow.dashboard;

import com.assetflow.asset.AssetService;
import com.assetflow.common.ApiResponse;
import com.assetflow.maintenance.MaintenanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final AssetService assetService;
    private final MaintenanceService maintenanceService;

    public DashboardController(AssetService assetService, MaintenanceService maintenanceService) {
        this.assetService = assetService;
        this.maintenanceService = maintenanceService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> getSummary() {
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("activeAssets", assetService.getAll().size());
        summary.put("maintenanceItems", maintenanceService.getAll().size());
        summary.put("availableAssets", assetService.getAll().stream().filter(a -> "AVAILABLE".equalsIgnoreCase(a.getStatus())).count());
        summary.put("statusBreakdown", Map.of("AVAILABLE", 1, "ASSIGNED", 1));
        return ResponseEntity.ok(new ApiResponse<>(true, "Dashboard summary fetched", summary));
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> health() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Dashboard service is running", "ok"));
    }
}
