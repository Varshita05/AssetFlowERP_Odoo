package com.assetflow.booking;

import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService service;

    public BookingController(BookingService service) {
        this.service = service;
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> health() {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Booking service running",
                        "ok"
                )
        );

    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Booking>>> getAll() {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Bookings fetched",
                        service.getAll()
                )
        );

    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Booking>> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Booking fetched",
                        service.getById(id)
                )
        );

    }

    @PostMapping
    public ResponseEntity<ApiResponse<Booking>> create(
            @RequestBody Booking booking) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Booking created",
                        service.save(booking)
                )
        );

    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Booking>> update(
            @PathVariable Long id,
            @RequestBody Booking booking) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Booking updated",
                        service.update(id, booking)
                )
        );

    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> delete(
            @PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Booking deleted",
                        "ok"
                )
        );

    }

    @GetMapping("/employee/{id}")
    public ResponseEntity<ApiResponse<List<Booking>>> getByEmployee(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Employee bookings fetched",
                        service.getByEmployee(id)
                )
        );

    }

    @GetMapping("/status/{status}")
    public ResponseEntity<ApiResponse<List<Booking>>> getByStatus(
            @PathVariable String status) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Bookings fetched",
                        service.getByStatus(status)
                )
        );

    }

    @GetMapping("/date/{date}")
    public ResponseEntity<ApiResponse<List<Booking>>> getByDate(
            @PathVariable LocalDate date) {

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Bookings fetched",
                        service.getByDate(date)
                )
        );

    }

}