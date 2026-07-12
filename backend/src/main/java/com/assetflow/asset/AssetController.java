package com.assetflow.asset;

import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assets")
public class AssetController {
    private final AssetService assetService;

    public AssetController(AssetService assetService) {
        this.assetService = assetService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Asset>>> getAll() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Assets fetched", assetService.getAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Asset>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Asset fetched", assetService.getById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Asset>> create(@RequestBody Asset asset) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Asset created", assetService.save(asset)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable Long id) {
        assetService.delete(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Asset deleted", "ok"));
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> health() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Asset service is running", "ok"));
    }
}
