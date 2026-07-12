package com.assetflow.maintenance;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MaintenanceService {

    private final MaintenanceRepository repository;

    public MaintenanceService(MaintenanceRepository repository) {
        this.repository = repository;
    }

    public List<Maintenance> getAll() {
        return repository.findAll();
    }

    public Maintenance getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Maintenance record not found"));
    }

    public Maintenance save(Maintenance maintenance) {
        return repository.save(maintenance);
    }

    public Maintenance update(Long id, Maintenance updated) {

        Maintenance maintenance = getById(id);

        maintenance.setAsset(updated.getAsset());
        maintenance.setIssue(updated.getIssue());
        maintenance.setPriority(updated.getPriority());
        maintenance.setStatus(updated.getStatus());

        return repository.save(maintenance);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public List<Maintenance> getByStatus(String status){
        return repository.findByStatus(status);
    }

    public List<Maintenance> getByAsset(Long assetId){
        return repository.findByAssetId(assetId);
    }

}