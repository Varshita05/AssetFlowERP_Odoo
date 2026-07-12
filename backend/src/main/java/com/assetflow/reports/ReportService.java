package com.assetflow.reports;

import com.assetflow.allocation.AssetAllocationRepository;
import com.assetflow.asset.Asset;
import com.assetflow.asset.AssetRepository;
import com.assetflow.audit.AuditRepository;
import com.assetflow.booking.BookingRepository;
import com.assetflow.department.Department;
import com.assetflow.department.DepartmentRepository;
import com.assetflow.employee.EmployeeRepository;
import com.assetflow.maintenance.MaintenanceRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ReportService {

    private final AssetRepository assetRepository;
    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;
    private final AssetAllocationRepository allocationRepository;
    private final BookingRepository bookingRepository;
    private final MaintenanceRepository maintenanceRepository;
    private final AuditRepository auditRepository;

    public ReportService(
            AssetRepository assetRepository,
            DepartmentRepository departmentRepository,
            EmployeeRepository employeeRepository,
            AssetAllocationRepository allocationRepository,
            BookingRepository bookingRepository,
            MaintenanceRepository maintenanceRepository,
            AuditRepository auditRepository) {

        this.assetRepository = assetRepository;
        this.departmentRepository = departmentRepository;
        this.employeeRepository = employeeRepository;
        this.allocationRepository = allocationRepository;
        this.bookingRepository = bookingRepository;
        this.maintenanceRepository = maintenanceRepository;
        this.auditRepository = auditRepository;
    }

    // ==========================================================
    // Dashboard KPIs
    // ==========================================================

    public DashboardReportDTO getDashboardReport() {

        DashboardReportDTO dto = new DashboardReportDTO();

        dto.setTotalAssets(assetRepository.count());
        dto.setAllocatedAssets(assetRepository.findByStatus("ALLOCATED").size());
        dto.setAvailableAssets(assetRepository.findByStatus("AVAILABLE").size());

        dto.setTotalEmployees(employeeRepository.count());
        dto.setTotalDepartments(departmentRepository.count());

        dto.setTotalBookings(bookingRepository.count());
        dto.setTotalMaintenance(maintenanceRepository.count());
        dto.setTotalAudits(auditRepository.count());

        return dto;
    }

    // ==========================================================
    // Asset Status Summary
    // ==========================================================

    public List<StatusCountDTO> getAssetStatusSummary() {

        List<StatusCountDTO> list = new ArrayList<>();

        list.add(new StatusCountDTO(
                "AVAILABLE",
                assetRepository.findByStatus("AVAILABLE").size()
        ));

        list.add(new StatusCountDTO(
                "ALLOCATED",
                assetRepository.findByStatus("ALLOCATED").size()
        ));

        list.add(new StatusCountDTO(
                "UNDER_MAINTENANCE",
                assetRepository.findByStatus("UNDER_MAINTENANCE").size()
        ));

        list.add(new StatusCountDTO(
                "DISPOSED",
                assetRepository.findByStatus("DISPOSED").size()
        ));

        return list;
    }

    // ==========================================================
    // Department-wise Assets
    // ==========================================================

    public List<DepartmentAssetDTO> getDepartmentWiseAssets() {

        List<DepartmentAssetDTO> list = new ArrayList<>();

        List<Department> departments = departmentRepository.findAll();

        for (Department department : departments) {

            long count = assetRepository
                    .findByDepartmentId(department.getId())
                    .size();

            list.add(new DepartmentAssetDTO(
                    department.getName(),
                    count
            ));
        }

        return list;
    }

    // ==========================================================
    // Allocation Statistics
    // ==========================================================

    public AllocationStatsDTO getAllocationStats() {

        AllocationStatsDTO dto = new AllocationStatsDTO();

        dto.setActive(
                allocationRepository.findByStatus("ACTIVE").size()
        );

        dto.setReturned(
                allocationRepository.findByStatus("RETURNED").size()
        );

        return dto;
    }

    // ==========================================================
    // Booking Statistics
    // ==========================================================

    public BookingStatsDTO getBookingStats() {

        BookingStatsDTO dto = new BookingStatsDTO();

        dto.setApproved(
                bookingRepository.findByStatus("APPROVED").size()
        );

        dto.setPending(
                bookingRepository.findByStatus("PENDING").size()
        );

        dto.setRejected(
                bookingRepository.findByStatus("REJECTED").size()
        );

        return dto;
    }

    // ==========================================================
    // Maintenance Statistics
    // ==========================================================

    public MaintenanceStatsDTO getMaintenanceStats() {

        MaintenanceStatsDTO dto = new MaintenanceStatsDTO();

        dto.setOpen(
                maintenanceRepository.findByStatus("OPEN").size()
        );

        dto.setInProgress(
                maintenanceRepository.findByStatus("IN_PROGRESS").size()
        );

        dto.setCompleted(
                maintenanceRepository.findByStatus("COMPLETED").size()
        );

        return dto;
    }

    // ==========================================================
    // Audit Statistics
    // ==========================================================

    public AuditStatsDTO getAuditStats() {

        AuditStatsDTO dto = new AuditStatsDTO();

        dto.setCompleted(
                auditRepository.findByStatus("COMPLETED").size()
        );

        dto.setPending(
                auditRepository.findByStatus("PENDING").size()
        );

        return dto;
    }

}