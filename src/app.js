const express = require('express');


const app = express();

/* 
note{
  title: "Express.js Basics",
  description: "Learn the basics of Express.js, a popular web application framework for Node.js. This tutorial covers setting up a simple server, handling routes, and sending responses.",
  }



  const notes =
  { 
  title: "Express.js Basics",
  description: "Learn the basics of Express.js, a popular web application framework for Node.js. This tutorial covers setting up a simple server, handling routes, and sending responses.",
  }

  { 
  title: "Express.js Basics",
  description: "Learn the basics of Express.js, a popular web application framework for Node.js. This tutorial covers setting up a simple server, handling routes, and sending responses.",
  }

  { 
  title: "Express.js Basics",
  description: "Learn the basics of Express.js, a popular web application framework for Node.js. This tutorial covers setting up a simple server, handling routes, and sending responses.",
  }
*/
app.use(express.json()); // for parsing application/json

const notes = []
app.post("/notes", (req, res) => {
   notes.push(req.body);
   res.status(201).json({
    message:"notes created successfully",


   })
   
})

app.get("/notes", (req, res) => {
    res.status(200).json({
        message:"notes retrieved successfully",
        data: notes
})
})
 
app.delete("/notes/:id", (req, res) => {
    const id = req.params.id;
    const noteIndex = notes.findIndex(note => note.id === id);
    if (noteIndex !== -1) {
        notes.splice(noteIndex, 1);
        res.status(200).json({
            message: "Note deleted successfully"
        });
    } else {
        res.status(404).json({
            message: "Note not found"
        });
    }
});

app.delete("/notes/:index", (req, res) => {
  const index = req.params.index;
  delete notes[index];
  res.status(200).json({
    message: "Note deleted successfully"
  })
})

app.patch("/notes/:id", (req, res) => {
  const id = req.params.id;
  const noteIndex = notes.findIndex(note => note.id === id);
  if (noteIndex !== -1) {
    Object.assign(notes[noteIndex], req.body);
    res.status(200).json({
      message: "Note updated successfully",
      data: notes[noteIndex]
    });
  } else {
    res.status(404).json({
      message: "Note not found"
    });
  }
});

app.patch("/notes/:index", (req, res) => {
  const index = req.params.index;
  const description = req.body.description;
  notes[index].description = description;
  res.status(200).json({
    message: "Note updated successfully",
    
  })
})

module.exports = app;