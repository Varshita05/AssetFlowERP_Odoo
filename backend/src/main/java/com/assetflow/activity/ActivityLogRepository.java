package com.assetflow.activity;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {

    List<ActivityLog> findByEmployeeId(Long employeeId);

    List<ActivityLog> findByModuleName(String moduleName);

    List<ActivityLog> findByAction(String action);

}