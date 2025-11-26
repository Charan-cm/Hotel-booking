package com.example.demo.controller;

import com.example.demo.dto.BookingRequest;
import com.example.demo.entity.Booking;
import com.example.demo.service.BookingService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody BookingRequest request) {
        Booking booking = bookingService.createBooking(request);
        if (booking == null)
            return ResponseEntity.badRequest().body("Invalid user or hotel");

        return ResponseEntity.ok(booking);
    }

    @GetMapping("/user/{id}")
    public ResponseEntity<?> getForUser(@PathVariable Long id) {
        List<Booking> list = bookingService.getBookingsForUser(id);
        return ResponseEntity.ok(list);
    }
}
