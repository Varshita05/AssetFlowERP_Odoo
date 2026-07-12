package com.assetflow.asset;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssetService {


    private final AssetRepository assetRepository;


    public AssetService(AssetRepository assetRepository) {
        this.assetRepository = assetRepository;
    }



    public List<Asset> getAll() {

        return assetRepository.findAll();

    }



    public Asset save(Asset asset) {

        return assetRepository.save(asset);

    }



    public Asset getById(Long id) {

        return assetRepository.findById(id)
                .orElseThrow(
                        () -> new RuntimeException("Asset not found")
                );

    }



    public Asset update(Long id, Asset updatedAsset) {

        Asset asset = getById(id);


        asset.setAssetTag(updatedAsset.getAssetTag());

        asset.setName(updatedAsset.getName());

        asset.setCategory(updatedAsset.getCategory());

        asset.setDepartment(updatedAsset.getDepartment());

        asset.setStatus(updatedAsset.getStatus());

        asset.setPurchaseDate(updatedAsset.getPurchaseDate());

        asset.setWarrantyEnd(updatedAsset.getWarrantyEnd());

        asset.setAssignedTo(updatedAsset.getAssignedTo());


        return assetRepository.save(asset);

    }



    public void delete(Long id) {

        Asset asset = getById(id);

        assetRepository.delete(asset);

    }



    // Additional ERP-specific queries

    public List<Asset> getByStatus(String status) {

        return assetRepository.findByStatus(status);

    }



    public List<Asset> getByCategory(Long categoryId) {

        return assetRepository.findByCategoryId(categoryId);

    }



    public List<Asset> getByDepartment(Long departmentId) {

        return assetRepository.findByDepartmentId(departmentId);

    }

}