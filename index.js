const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const ip = require("ip");

const app = express();
const port = process.env.PORT || 3000;
const ipAddress = ip.address();

const server = require("http").createServer(app);

app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));

app.use("/public", express.static(path.join(__dirname, "public")));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/ad", require("./routes/ad"));
app.use("/api/banner", require("./routes/banner"));
app.use("/api/categorie", require("./routes/categorie"));
app.use("/api/search", require("./routes/search"));

server.listen(port, ipAddress, () =>
  console.log(`Server started on ${ipAddress} port ${port}`)
);
