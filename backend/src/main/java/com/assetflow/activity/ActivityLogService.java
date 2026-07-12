package com.assetflow.activity;

import com.assetflow.employee.Employee;
import com.assetflow.employee.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ActivityLogService {

    private final ActivityLogRepository activityRepository;
    private final EmployeeRepository employeeRepository;

    public ActivityLogService(ActivityLogRepository activityRepository,
                              EmployeeRepository employeeRepository) {
        this.activityRepository = activityRepository;
        this.employeeRepository = employeeRepository;
    }

    public List<ActivityLog> getAllActivities() {
        return activityRepository.findAll();
    }

    public ActivityLog getActivity(Long id) {
        return activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Activity not found"));
    }

    public ActivityLog createActivity(ActivityLog activity) {

        if (activity.getEmployee() != null &&
                activity.getEmployee().getId() != null) {

            Employee employee = employeeRepository.findById(
                    activity.getEmployee().getId()
            ).orElseThrow(() -> new RuntimeException("Employee not found"));

            activity.setEmployee(employee);
        }

        return activityRepository.save(activity);
    }

    public void deleteActivity(Long id) {

        ActivityLog activity = activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Activity not found"));

        activityRepository.delete(activity);
    }

    public List<ActivityLog> getByEmployee(Long employeeId) {
        return activityRepository.findByEmployeeId(employeeId);
    }

    public List<ActivityLog> getByModule(String module) {
        return activityRepository.findByModuleName(module);
    }

    public List<ActivityLog> getByAction(String action) {
        return activityRepository.findByAction(action);
    }
}