const http = require("http");
const fs = require("fs");
const port = 8080;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    fs.readFile("index.html", (err, data) => {
      res.writeHead(200, { "content-type": "text/html" });
      res.end(data);
    });
  } else if (req.url === "/about") {
    fs.readFile("about.html", (err, data) => {
      res.writeHead(200, { "content-type": "text/html" });
      res.end(data);
    });
  } else if (req.url === "/contact") {
    fs.readFile("contact-me.html", (err, data) => {
      res.writeHead(200, { "content-type": "text/html" });
      res.end(data);
    });
  } else {
    fs.readFile("404.html", (err, data) => {
      res.writeHead(404, { "content-type": "text/html" });
      res.end(data);
    });
  }
});

server.listen(port, (err) => {
  if (err) {
    console.log("Something went wrong, ", err);
  } else {
    console.log(`Server is running on http://localhost:${port}`);
  }
});
