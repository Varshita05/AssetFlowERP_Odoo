package com.assetflow.reports;

import com.assetflow.common.ApiResponse;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/dashboard")
    public ApiResponse<DashboardReportDTO> getDashboardReport() {
        return new ApiResponse<>(
                true,
                "Dashboard report fetched successfully",
                reportService.getDashboardReport()
        );
    }

    @GetMapping("/assets/status")
    public ApiResponse<List<StatusCountDTO>> getAssetStatusSummary() {
        return new ApiResponse<>(
                true,
                "Asset status summary fetched successfully",
                reportService.getAssetStatusSummary()
        );
    }

    @GetMapping("/assets/department")
    public ApiResponse<List<DepartmentAssetDTO>> getDepartmentWiseAssets() {
        return new ApiResponse<>(
                true,
                "Department-wise asset report fetched successfully",
                reportService.getDepartmentWiseAssets()
        );
    }

    @GetMapping("/allocations")
    public ApiResponse<AllocationStatsDTO> getAllocationStats() {
        return new ApiResponse<>(
                true,
                "Allocation statistics fetched successfully",
                reportService.getAllocationStats()
        );
    }

    @GetMapping("/bookings")
    public ApiResponse<BookingStatsDTO> getBookingStats() {
        return new ApiResponse<>(
                true,
                "Booking statistics fetched successfully",
                reportService.getBookingStats()
        );
    }

    @GetMapping("/maintenance")
    public ApiResponse<MaintenanceStatsDTO> getMaintenanceStats() {
        return new ApiResponse<>(
                true,
                "Maintenance statistics fetched successfully",
                reportService.getMaintenanceStats()
        );
    }

    @GetMapping("/audits")
    public ApiResponse<AuditStatsDTO> getAuditStats() {
        return new ApiResponse<>(
                true,
                "Audit statistics fetched successfully",
                reportService.getAuditStats()
        );
    }
}