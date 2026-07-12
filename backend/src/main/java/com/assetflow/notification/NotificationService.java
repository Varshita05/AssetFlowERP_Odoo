package com.assetflow.notification;

import com.assetflow.employee.Employee;
import com.assetflow.employee.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final EmployeeRepository employeeRepository;

    public NotificationService(NotificationRepository notificationRepository,
                               EmployeeRepository employeeRepository) {
        this.notificationRepository = notificationRepository;
        this.employeeRepository = employeeRepository;
    }

    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    public Notification getNotificationById(Long id) {
        return notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
    }

    public Notification createNotification(Notification notification) {

        if (notification.getEmployee() != null &&
                notification.getEmployee().getId() != null) {

            Employee employee = employeeRepository.findById(
                    notification.getEmployee().getId()
            ).orElseThrow(() -> new RuntimeException("Employee not found"));

            notification.setEmployee(employee);
        }

        notification.setRead(false);

        return notificationRepository.save(notification);
    }

    public Notification updateNotification(Long id, Notification updatedNotification) {

        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        notification.setTitle(updatedNotification.getTitle());
        notification.setMessage(updatedNotification.getMessage());
        notification.setType(updatedNotification.getType());

        if (updatedNotification.getEmployee() != null &&
                updatedNotification.getEmployee().getId() != null) {

            Employee employee = employeeRepository.findById(
                    updatedNotification.getEmployee().getId()
            ).orElseThrow(() -> new RuntimeException("Employee not found"));

            notification.setEmployee(employee);
        }

        return notificationRepository.save(notification);
    }

    public Notification markAsRead(Long id) {

        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        notification.setRead(true);

        return notificationRepository.save(notification);
    }

    public void deleteNotification(Long id) {

        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        notificationRepository.delete(notification);
    }

    public List<Notification> getNotificationsByEmployee(Long employeeId) {
        return notificationRepository.findByEmployeeId(employeeId);
    }

    public List<Notification> getUnreadNotifications() {
        return notificationRepository.findByIsRead(false);
    }

    public List<Notification> getReadNotifications() {
        return notificationRepository.findByIsRead(true);
    }

    public List<Notification> getNotificationsByType(String type) {
        return notificationRepository.findByType(type);
    }
}