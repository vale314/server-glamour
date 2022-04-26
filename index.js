const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const ip = require("ip");

const app = express();
const port = process.env.PORT || 3000;
const ipAddress = ip.address();

const server = require("http").createServer(app);

app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));
app.use(bodyParser.json({ limit: "50mb" }));

app.use("/public", express.static(path.join(__dirname, "public")));

app.use("/api/auth", require("./routes/auth")); //Global
app.use("/api/ad", require("./routes/ad")); //Admin
app.use("/api/banner", require("./routes/banner")); //Admin
app.use("/api/categorie", require("./routes/categorie")); //User - Admin
app.use("/api/search", require("./routes/search")); //User
app.use("/api/size", require("./routes/size")); //User - Admin
app.use("/api/tag", require("./routes/tag")); //User - Admin
app.use("/api/model", require("./routes/model")); //User - Admin
app.use("/api/product", require("./routes/product")); //User - Admin
app.use("/api/auth-seller", require("./routes/auth-seller")); //User - Admin
app.use("/api/store", require("./routes/store")); //Seller - User
app.use("/api/auth-admin", require("./routes/auth-admin")); //Seller - User
app.use("/api/example", require("./routes/example")); //Seller - User
app.use("/api/purchase", require("./routes/purchase")); //Seller - User
app.use("/api/review", require("./routes/review")); //Seller - User
app.use("/api/brand", require("./routes/brand")); //Admin - User
app.use("/api/ia", require("./routes/ia"));

server.listen(port, ipAddress, () => console.log(`Server started on ${ipAddress} port ${port}`));
