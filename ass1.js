const express = require('express')
const app = express()

app.use(express.json());

let Bookings = [];
/* Event Details 
View all bookings, register for events, view a specific booking , update participant details , cancel a booking
*/

var title,name,usn;
let nextId=1;

app.post('/booking',(req,res)=>{
    title = req.body.title;
    name = req.body.name;
    usn = req.body.usn;

    const details = {
        id: nextId++,
        title,
        name,
        usn
    }
    
    Bookings.push(details);
    console.log('booking added:', details);
    res.json(details);
})

app.get('/booking',(req,res)=>{
        res.json(Bookings);
})

app.get('/booking/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.json({ error: 'invalid id' });

    const booking = Bookings.find(b => b.id === id);
    if (!booking) return res.json({ error: 'booking not found' });

    res.json(booking);
})

app.put('/booking/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.json({ error: 'invalid id' });

    const newName = req.body.name;
    const newTitle = req.body.title;

    if (!newName && !newTitle) {
        return res.json({ error: 'provide name or title to update' });
    }

    const idx = Bookings.findIndex(b => b.id === id);
    if (idx === -1) return res.json({ error: 'booking not found' });

    if (newName) Bookings[idx].name = newName;
    if (newTitle) Bookings[idx].title = newTitle;

    console.log('updated booking id', id, Bookings[idx]);
    res.json(Bookings[idx]);
})

app.delete('/booking/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.json({ error: 'invalid id' });

    const idx = Bookings.findIndex(b => b.id === id);
    if (idx === -1) return res.json({ error: 'booking not found' });

    const removed = Bookings.splice(idx, 1)[0];
    console.log('deleted booking:', removed);
    res.json({ deleted: removed });
})

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})