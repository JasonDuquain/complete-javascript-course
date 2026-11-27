'use strict';

const createBooking = function(flightNum, numPassengers, price) {

    const bookings = [];
    
    const booking = {
        flightNum,
        numPassengers,
        price
    }

    console.log(booking);
    bookings.push(booking)
    
}

createBooking('LH123');