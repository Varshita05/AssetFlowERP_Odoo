package com.assetflow.asset;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AssetRepository extends JpaRepository<Asset,Long> {


    List<Asset> findByStatus(String status);


    List<Asset> findByCategoryId(Long categoryId);


    List<Asset> findByDepartmentId(Long departmentId);

}