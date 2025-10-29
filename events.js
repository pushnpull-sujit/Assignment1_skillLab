/* Event Details 
title,description,image,date,capacity
*/

var events = [];

events.push({
    title: "Music Concert",
    description: "An evening of classical music performances.",
    image: "concert.jpg",
    date: Date.parse("2025-10-15"),
    capacity: 300
});

events.push({
    title: "Freshers",
    description: "A fun-filled party to welcome new students.",
    image: "welcome_party.jpg",
    date: Date.parse("2025-11-01"),
    capacity: 500
});

events.push({
    title: "Aerofilia",
    description: "An event celebrating the art of flight and aviation.",
    image: "aerofilia.jpg",
    date: Date.parse("2025-12-10"),
    capacity: 200
});

//Event = events.filter(event => event.title !== "Freshers");
let EventIndex = events.findIndex(event => event.title === "Freshers");
console.log(EventIndex);

events[EventIndex].capacity = 600;

console.log(events);
//console.log(Event);

