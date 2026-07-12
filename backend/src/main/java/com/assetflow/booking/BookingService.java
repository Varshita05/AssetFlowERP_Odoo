package com.assetflow.booking;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository repository;

    public BookingService(BookingRepository repository) {
        this.repository = repository;
    }

    public List<Booking> getAll() {
        return repository.findAll();
    }

    public Booking getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));
    }

    public Booking save(Booking booking) {

        if (booking.getStatus() == null) {
            booking.setStatus("BOOKED");
        }

        return repository.save(booking);
    }

    public Booking update(Long id, Booking updated) {

        Booking booking = getById(id);

        booking.setResourceName(updated.getResourceName());
        booking.setBookedBy(updated.getBookedBy());
        booking.setBookingDate(updated.getBookingDate());
        booking.setStartTime(updated.getStartTime());
        booking.setEndTime(updated.getEndTime());
        booking.setStatus(updated.getStatus());

        return repository.save(booking);
    }

    public void delete(Long id) {

        Booking booking = getById(id);

        repository.delete(booking);

    }

    public List<Booking> getByEmployee(Long employeeId) {

        return repository.findByBookedById(employeeId);

    }

    public List<Booking> getByStatus(String status) {

        return repository.findByStatus(status);

    }

    public List<Booking> getByDate(LocalDate date) {

        return repository.findByBookingDate(date);

    }

}