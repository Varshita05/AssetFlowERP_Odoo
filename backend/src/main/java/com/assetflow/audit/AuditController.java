package com.assetflow.audit;

import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/audits")
public class AuditController {

    private final AuditService service;

    public AuditController(AuditService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Audit>>> getAll() {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Audits fetched",
                        service.getAll()
                )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Audit>> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Audit fetched",
                        service.getById(id)
                )
        );
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Audit>> create(
            @RequestBody Audit audit) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Audit created",
                        service.save(audit)
                )
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Audit>> update(
            @PathVariable Long id,
            @RequestBody Audit audit) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Audit updated",
                        service.update(id, audit)
                )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> delete(
            @PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Audit deleted",
                        "ok"
                )
        );
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<ApiResponse<List<Audit>>> getByStatus(
            @PathVariable String status) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Audits fetched",
                        service.getByStatus(status)
                )
        );
    }

    @GetMapping("/asset/{id}")
    public ResponseEntity<ApiResponse<List<Audit>>> getByAsset(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Asset audits fetched",
                        service.getByAsset(id)
                )
        );
    }

}