const http = require("http");
const fs = require("fs");
const port = 8080;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    serveFile(res, "index.html");
  } else if (req.url === "/about") {
    serveFile(res, "about.html");
  } else if (req.url === "/contact-me") {
    serveFile(res, "contact-me.html");
  } else {
    serveFile(res, "404.html", 404);
  }
});

function serveFile(res, filePath, statusCode = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "content-type": "text/plain" });
      res.end("500 - Internal Server Error");
      return;
    }
    res.writeHead(statusCode, { "content-type": "text/html" });
    res.end(data);
  });
}

server.listen(port, (err) => {
  if (err) {
    console.log("Something went wrong, ", err);
  } else {
    console.log(`Server is running on http://localhost:${port}`);
  }
});
