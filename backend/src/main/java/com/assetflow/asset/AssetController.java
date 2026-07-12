package com.assetflow.asset;


import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/assets")
public class AssetController {


    private final AssetService assetService;


    public AssetController(AssetService assetService){

        this.assetService = assetService;

    }



    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> health(){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Asset service running",
                        "ok"
                )
        );

    }



    @GetMapping
    public ResponseEntity<ApiResponse<List<Asset>>> getAll(){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Assets fetched",
                        assetService.getAll()
                )
        );

    }



    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Asset>> getById(
            @PathVariable Long id){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Asset fetched",
                        assetService.getById(id)
                )
        );

    }



    @PostMapping
    public ResponseEntity<ApiResponse<Asset>> create(
            @RequestBody Asset asset){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Asset created",
                        assetService.save(asset)
                )
        );

    }



    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Asset>> update(
            @PathVariable Long id,
            @RequestBody Asset asset){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Asset updated",
                        assetService.update(id, asset)
                )
        );

    }



    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> delete(
            @PathVariable Long id){

        assetService.delete(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Asset deleted",
                        "ok"
                )
        );

    }



    // Get assets by status
    @GetMapping("/status/{status}")
    public ResponseEntity<ApiResponse<List<Asset>>> getByStatus(
            @PathVariable String status){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Assets fetched by status",
                        assetService.getByStatus(status)
                )
        );

    }



    // Get assets by category
    @GetMapping("/category/{id}")
    public ResponseEntity<ApiResponse<List<Asset>>> getByCategory(
            @PathVariable Long id){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Assets fetched by category",
                        assetService.getByCategory(id)
                )
        );

    }



    // Get assets by department
    @GetMapping("/department/{id}")
    public ResponseEntity<ApiResponse<List<Asset>>> getByDepartment(
            @PathVariable Long id){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Assets fetched by department",
                        assetService.getByDepartment(id)
                )
        );

    }

}