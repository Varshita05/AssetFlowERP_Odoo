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
        return assetRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Asset not found"));
    }

    public void delete(Long id) {
        assetRepository.deleteById(id);
    }
}
