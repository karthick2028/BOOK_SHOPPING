package com.example.parkinglot;

import com.example.parkinglot.model.*;
import com.example.parkinglot.service.EntryGate;
import com.example.parkinglot.service.ExitGate;
import com.example.parkinglot.service.ParkingLot;

import java.time.LocalDateTime;

public class ParkingLotTest {

    public static void main(String[] args) {
        testNearestSmallestSpotAllocation();
        testPricingAndSpotReleaseOnExit();
        testRejectDuplicateVehicleAndFullLot();
        System.out.println("All ParkingLotTest assertions passed!");
    }

    private static ParkingLot createSampleLot() {
        ParkingLot.resetInstance();
        ParkingLot lot = ParkingLot.getInstance("Riverside Test Parking");
        ParkingFloor f1 = new ParkingFloor(1);
        f1.addSpot(new ParkingSpot("P1-B01", 1, SpotType.MOTORCYCLE));
        f1.addSpot(new ParkingSpot("P1-C01", 1, SpotType.COMPACT));
        f1.addSpot(new ParkingSpot("P1-L01", 1, SpotType.LARGE));
        lot.addFloor(f1);
        return lot;
    }

    private static void testNearestSmallestSpotAllocation() {
        ParkingLot lot = createSampleLot();
        EntryGate entry = new EntryGate("IN-03", lot);

        Ticket bike1 = entry.processEntry(new Vehicle("TN-BIKE-301", VehicleType.MOTORCYCLE));
        assert bike1.getSpot().getSpotId().equals("P1-B01") : "Bike should get MOTORCYCLE spot first";

        Ticket bike2 = entry.processEntry(new Vehicle("TN-BIKE-302", VehicleType.MOTORCYCLE));
        assert bike2.getSpot().getSpotId().equals("P1-C01") : "Second bike should overflow to COMPACT spot";
    }

    private static void testPricingAndSpotReleaseOnExit() {
        ParkingLot lot = createSampleLot();
        EntryGate entry = new EntryGate("IN-03", lot);
        ExitGate exit = new ExitGate("OUT-03", lot);

        LocalDateTime entryTime = LocalDateTime.of(2026, 12, 5, 8, 45);
        Ticket carTicket = entry.processEntry(new Vehicle("TN-CAR-401", VehicleType.CAR), entryTime);
        assert lot.getActiveTicketCount() == 1;

        PaymentReceipt receipt = exit.processExit(carTicket.getTicketId(), PaymentMethod.CARD, entryTime.plusHours(2).plusMinutes(10));
        assert receipt.amount() == 60.0 : "2h 10m for CAR should bill 3 hours * 20.0 = 60.0";
        assert carTicket.getStatus() == TicketStatus.PAID;
        assert carTicket.getSpot().isAvailable() : "Spot must be freed on exit";
        assert lot.getActiveTicketCount() == 0;
    }

    private static void testRejectDuplicateVehicleAndFullLot() {
        ParkingLot lot = createSampleLot();
        EntryGate entry = new EntryGate("IN-03", lot);

        entry.processEntry(new Vehicle("TN-TRUCK-501", VehicleType.TRUCK));

        boolean duplicateRejected = false;
        try {
            entry.processEntry(new Vehicle("TN-TRUCK-501", VehicleType.TRUCK));
        } catch (IllegalStateException ex) {
            duplicateRejected = true;
        }
        assert duplicateRejected : "Duplicate vehicle entry should be rejected";

        boolean fullRejected = false;
        try {
            entry.processEntry(new Vehicle("TN-TRUCK-502", VehicleType.TRUCK));
        } catch (IllegalStateException ex) {
            fullRejected = true;
        }
        assert fullRejected : "Second truck should fail when LARGE spot is full";
    }
}
