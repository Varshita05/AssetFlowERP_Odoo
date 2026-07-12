package com.assetflow.audit;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuditService {

    private final AuditRepository repository;

    public AuditService(AuditRepository repository) {
        this.repository = repository;
    }

    public List<Audit> getAll() {
        return repository.findAll();
    }

    public Audit getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Audit not found"));
    }

    public Audit save(Audit audit) {

        if (audit.getStatus() == null) {
            audit.setStatus("SCHEDULED");
        }

        return repository.save(audit);
    }

    public Audit update(Long id, Audit updated) {

        Audit audit = getById(id);

        audit.setAsset(updated.getAsset());
        audit.setAuditDate(updated.getAuditDate());
        audit.setAuditor(updated.getAuditor());
        audit.setRemarks(updated.getRemarks());
        audit.setStatus(updated.getStatus());

        return repository.save(audit);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public List<Audit> getByStatus(String status) {
        return repository.findByStatus(status);
    }

    public List<Audit> getByAsset(Long assetId) {
        return repository.findByAssetId(assetId);
    }

}