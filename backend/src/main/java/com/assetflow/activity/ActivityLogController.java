package com.assetflow.activity;

import com.assetflow.common.ApiResponse;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activity")
@CrossOrigin(origins = "*")
public class ActivityLogController {

    private final ActivityLogService activityService;

    public ActivityLogController(ActivityLogService activityService) {
        this.activityService = activityService;
    }

    @GetMapping
    public ApiResponse<List<ActivityLog>> getAll() {
        return new ApiResponse<>(true, "Activities fetched", activityService.getAllActivities());
    }

    @GetMapping("/{id}")
    public ApiResponse<ActivityLog> getById(@PathVariable Long id) {
        return new ApiResponse<>(true, "Activity fetched", activityService.getActivity(id));
    }

    @PostMapping
    public ApiResponse<ActivityLog> create(@RequestBody ActivityLog activity) {
        return new ApiResponse<>(true, "Activity created", activityService.createActivity(activity));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        activityService.deleteActivity(id);
        return new ApiResponse<>(true, "Activity deleted", null);
    }

    @GetMapping("/employee/{employeeId}")
    public ApiResponse<List<ActivityLog>> byEmployee(@PathVariable Long employeeId) {
        return new ApiResponse<>(true, "Employee activities", activityService.getByEmployee(employeeId));
    }

    @GetMapping("/module/{module}")
    public ApiResponse<List<ActivityLog>> byModule(@PathVariable String module) {
        return new ApiResponse<>(true, "Module activities", activityService.getByModule(module));
    }

    @GetMapping("/action/{action}")
    public ApiResponse<List<ActivityLog>> byAction(@PathVariable String action) {
        return new ApiResponse<>(true, "Action activities", activityService.getByAction(action));
    }
}