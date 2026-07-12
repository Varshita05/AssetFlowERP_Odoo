package com.assetflow.booking;

import com.assetflow.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Booking>>> getAll() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Bookings fetched", bookingService.getAll()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Booking>> create(@RequestBody Booking booking) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Booking created", bookingService.save(booking)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable Long id) {
        bookingService.delete(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Booking deleted", "ok"));
    }
}
