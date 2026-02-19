const app = require("./src/app");

app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.get("/about", (req, res) => {
    res.send("about pages");
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
