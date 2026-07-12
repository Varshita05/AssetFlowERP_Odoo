package com.assetflow.allocation;

import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/allocations")
public class AllocationController {
    private final AllocationService allocationService;

    public AllocationController(AllocationService allocationService) {
        this.allocationService = allocationService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Allocation>>> getAll() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Allocations fetched", allocationService.getAll()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Allocation>> create(@RequestBody Allocation allocation) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Allocation created", allocationService.save(allocation)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable Long id) {
        allocationService.delete(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Allocation deleted", "ok"));
    }
}
