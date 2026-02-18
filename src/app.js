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

const notes = []
app.post("/notes", (req, res) => {
   console.log("req.body");

})
module.exports = app;