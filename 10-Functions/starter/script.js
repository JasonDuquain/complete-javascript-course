'use strict';

const createBooking = function(flightNum, numPassengers = 1, price = 199 * numPassengers) {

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
createBooking('LH123', 2, 800)
createBooking('LH123', 3);


createBooking('LH123', 3);
createBooking('LH123', 3);
createBooking('LH123', 3);

createBooking('LH123', 3);
createBooking('LH123', 3);
createBooking('LH123', 3);
createBooking('LH123', 3);
createBooking('LH123', 3);


createBooking('q');



