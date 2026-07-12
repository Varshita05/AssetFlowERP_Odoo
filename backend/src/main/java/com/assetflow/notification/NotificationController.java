package com.assetflow.notification;

import com.assetflow.common.ApiResponse;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public ApiResponse<List<Notification>> getAllNotifications() {
        return new ApiResponse<>(
                true,
                "Notifications fetched successfully",
                notificationService.getAllNotifications()
        );
    }

    @GetMapping("/{id}")
    public ApiResponse<Notification> getNotification(@PathVariable Long id) {
        return new ApiResponse<>(
                true,
                "Notification fetched successfully",
                notificationService.getNotificationById(id)
        );
    }

    @PostMapping
    public ApiResponse<Notification> createNotification(
            @RequestBody Notification notification) {

        return new ApiResponse<>(
                true,
                "Notification created successfully",
                notificationService.createNotification(notification)
        );
    }

    @PutMapping("/{id}")
    public ApiResponse<Notification> updateNotification(
            @PathVariable Long id,
            @RequestBody Notification notification) {

        return new ApiResponse<>(
                true,
                "Notification updated successfully",
                notificationService.updateNotification(id, notification)
        );
    }

    @PutMapping("/{id}/read")
    public ApiResponse<Notification> markAsRead(
            @PathVariable Long id) {

        return new ApiResponse<>(
                true,
                "Notification marked as read",
                notificationService.markAsRead(id)
        );
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteNotification(
            @PathVariable Long id) {

        notificationService.deleteNotification(id);

        return new ApiResponse<>(
                true,
                "Notification deleted successfully",
                null
        );
    }

    @GetMapping("/employee/{employeeId}")
    public ApiResponse<List<Notification>> getByEmployee(
            @PathVariable Long employeeId) {

        return new ApiResponse<>(
                true,
                "Employee notifications fetched successfully",
                notificationService.getNotificationsByEmployee(employeeId)
        );
    }

    @GetMapping("/unread")
    public ApiResponse<List<Notification>> getUnreadNotifications() {

        return new ApiResponse<>(
                true,
                "Unread notifications fetched successfully",
                notificationService.getUnreadNotifications()
        );
    }

    @GetMapping("/read")
    public ApiResponse<List<Notification>> getReadNotifications() {

        return new ApiResponse<>(
                true,
                "Read notifications fetched successfully",
                notificationService.getReadNotifications()
        );
    }

    @GetMapping("/type/{type}")
    public ApiResponse<List<Notification>> getByType(
            @PathVariable String type) {

        return new ApiResponse<>(
                true,
                "Notifications fetched successfully",
                notificationService.getNotificationsByType(type)
        );
    }
}