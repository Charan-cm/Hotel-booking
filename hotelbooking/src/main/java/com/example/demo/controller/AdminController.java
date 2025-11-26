package com.example.demo.controller;

import com.example.demo.entity.Hotel;
import com.example.demo.service.HotelService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/admin")
public class AdminController {

    private final HotelService hotelService;

    public AdminController(HotelService hotelService) {
        this.hotelService = hotelService;
    }

    @GetMapping("/hotels")
    public List<Hotel> getHotels() {
        return hotelService.findAll();
    }

    @PostMapping("/hotels")
    public ResponseEntity<?> addHotel(@RequestBody Hotel hotel) {

        if (hotel.getPricePerNight() == null)
            return ResponseEntity.badRequest().body("Missing price");

        Hotel saved = hotelService.save(hotel);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/hotels/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {

        boolean removed = hotelService.delete(id);

        if (!removed) return ResponseEntity.notFound().build();

        return ResponseEntity.ok("Hotel Deleted Successfully");
    }
}
