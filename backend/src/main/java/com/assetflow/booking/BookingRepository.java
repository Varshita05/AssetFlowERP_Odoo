package com.assetflow.booking;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByBookedById(Long employeeId);

    List<Booking> findByStatus(String status);

    List<Booking> findByBookingDate(LocalDate bookingDate);

}