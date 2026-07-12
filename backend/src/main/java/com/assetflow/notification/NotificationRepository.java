package com.assetflow.notification;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findByEmployeeId(Long employeeId);

    List<Notification> findByIsRead(boolean isRead);

    List<Notification> findByType(String type);

}