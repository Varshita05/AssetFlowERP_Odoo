package com.assetflow.allocation;


import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;


@Service
public class AssetAllocationService {


    private final AssetAllocationRepository repository;


    public AssetAllocationService(
            AssetAllocationRepository repository){

        this.repository = repository;

    }



    public List<AssetAllocation> getAll(){

        return repository.findAll();

    }



    public AssetAllocation getById(Long id){

        return repository.findById(id)
                .orElseThrow(
                        () -> new RuntimeException(
                                "Allocation not found"
                        )
                );

    }



    public AssetAllocation save(
            AssetAllocation allocation){


        if(allocation.getAllocatedFrom()==null){

            allocation.setAllocatedFrom(
                    LocalDate.now()
            );

        }


        if(allocation.getStatus()==null){

            allocation.setStatus("ACTIVE");

        }


        return repository.save(allocation);

    }




    public AssetAllocation returnAsset(Long id){


        AssetAllocation allocation =
                getById(id);


        allocation.setStatus("RETURNED");

        allocation.setAllocatedTo(
                LocalDate.now()
        );


        return repository.save(allocation);

    }




    public void delete(Long id){

        repository.deleteById(id);

    }




    public List<AssetAllocation> getByEmployee(
            Long employeeId){

        return repository.findByEmployeeId(employeeId);

    }




    public List<AssetAllocation> getByAsset(
            Long assetId){

        return repository.findByAssetId(assetId);

    }



}