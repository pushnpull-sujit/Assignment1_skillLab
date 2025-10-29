const express = require('express')
const app = express()

app.use(express.json());

/* Event Details 
title,description,image,date,capacity
*/

let events = [];

app.post('/event',(req,res)=>{
    let title = req.body.title;
    let description = req.body.description;
    let image = req.body.image;
    let date = req.body.date;
    let capacity = req.body.capacity;

    const details = {
        title,
        description: description || '',
        image: image || '',
        date,
        capacity,
    }

    events.push(details);
    console.log('event added:', details);
    res.json(details);
})

app.get('/event',(req,res)=>{
        res.json(events);
})

app.put('/event/:title',(req,res)=>{

    const titleParam = req.params.title;
    const idx = events.findIndex(e => e.title === titleParam);
    if (idx === -1) return res.json({ error: 'event not found' });

    const ev = events[idx];
    const newTitle = req.body.title;
    const newDescription = req.body.description;
    const newImage = req.body.image;
    const newDate = req.body.date;
    const newCapacity = req.body.capacity;

    if (newTitle) ev.title = newTitle;
    if (newDescription) ev.description = newDescription;
    if (newImage) ev.image = newImage;
    if (newDate) ev.date = Date.parse(newDate);
    if (newCapacity) ev.capacity = Number(newCapacity);

    console.log('event updated for title', titleParam, ev);
    res.json(ev);
})

app.delete('/event/:title',(req,res)=>{

    const titleParam = req.params.title;
    const idx = events.findIndex(e => e.title === titleParam);
    if (idx === -1) return res.json({ error: 'event not found' });

    const removed = events.splice(idx, 1)[0];
    console.log('deleted event:', removed);
    return res.json({ deleted: removed, events });
})


// app.get('/resume', (req, res) => {
//     const resume = {
//         name: "Nabil",
//         title: "Full Stack Developer",
//         contact: {
//             email: "xyz@gmail.com",
//             phone: "1234567890"
//         },
//         skills: ["JavaScript", "Node.js", "React", "Express", "MongoDB"],
//         college: {
//             name: "ABC University",
//             degree: "Bachelor of Science in Computer Science",
//             graduationYear: "2027"
//         },
// }
//     res.json(resume)
// })
// app.get('/bio', (req, res) => {
//     const bio = {
//         bio: "Passionate full stack developer with experience in building web applications using modern technologies. Skilled in JavaScript, Node.js, React, and database management. Eager to contribute to team success through hard work and dedication."
//     }
//     res.json(bio)
// })

// app.get('/skills', (req, res) => {
//     const skills = [    
//         "JavaScript", "Node.js", "React", "Express", "MongoDB"
//     ]
//     res.json(skills)
// })

// //Route Parameters Example:
// app.get('/users/:userId', (req, res) => {
//     const userId = req.params.userId
//     console.log(userId)
//     res.status(200)
// })

// //Query Parameters Example:
// app.get('/login', (req, res) => {
//     const username = req.query.username;
//     const password = req.query.password;
//     console.log(`Username: ${username}, Password: ${password}`);
//     res.status(200)
// })

// app.get('/movie', (req, res) => {
//     const title = req.query.title;
//     const actor = req.query.actor;
//     const actress = req.query.actress;
//     const director = req.query.director;
//     console.log(`Title:${title}\nActor:${actor}\n Actress:${actress}\n Director:${director}`);
//     res.status(200)    
// })

// app.post('/login', (req, res) => {
//     const username = req.body.username;
//     const password = req.body.password;
//     console.log(`Username: ${username}, Password: ${password}`);
//     res.status(200)
// })




app.listen(3000, () => {
    console.log('Server is running on port 3000')
})