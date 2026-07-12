package com.assetflow.allocation;


import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;



@RestController
@RequestMapping("/api/allocations")
public class AssetAllocationController {


    private final AssetAllocationService service;



    public AssetAllocationController(
            AssetAllocationService service){

        this.service = service;

    }



    @GetMapping
    public ResponseEntity<ApiResponse<List<AssetAllocation>>> getAll(){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Allocations fetched",
                        service.getAll()
                )
        );

    }



    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<AssetAllocation>> getById(
            @PathVariable Long id){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Allocation fetched",
                        service.getById(id)
                )
        );

    }



    @PostMapping
    public ResponseEntity<ApiResponse<AssetAllocation>> create(
            @RequestBody AssetAllocation allocation){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Asset allocated",
                        service.save(allocation)
                )
        );

    }



    @PutMapping("/{id}/return")
    public ResponseEntity<ApiResponse<AssetAllocation>> returnAsset(
            @PathVariable Long id){


        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Asset returned",
                        service.returnAsset(id)
                )
        );

    }




    @GetMapping("/employee/{id}")
    public ResponseEntity<ApiResponse<List<AssetAllocation>>> byEmployee(
            @PathVariable Long id){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee allocations fetched",
                        service.getByEmployee(id)
                )
        );

    }



    @GetMapping("/asset/{id}")
    public ResponseEntity<ApiResponse<List<AssetAllocation>>> byAsset(
            @PathVariable Long id){

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Asset allocations fetched",
                        service.getByAsset(id)
                )
        );

    }

}