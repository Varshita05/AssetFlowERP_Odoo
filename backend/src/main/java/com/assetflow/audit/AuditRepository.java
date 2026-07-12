package com.assetflow.audit;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditRepository extends JpaRepository<Audit, Long> {

    List<Audit> findByStatus(String status);

    List<Audit> findByAssetId(Long assetId);

}