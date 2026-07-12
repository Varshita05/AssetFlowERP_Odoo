package com.assetflow.logs;

import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/activity")
public class ActivityLogController {
    private final ActivityLogService activityLogService;

    public ActivityLogController(ActivityLogService activityLogService) {
        this.activityLogService = activityLogService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ActivityLog>>> getAll() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Activity logs fetched", activityLogService.getAll()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ActivityLog>> create(@RequestBody ActivityLog activityLog) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Activity log created", activityLogService.save(activityLog)));
    }
}
