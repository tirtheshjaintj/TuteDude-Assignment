const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const adminRoutes = require("./routes/admin.routes.js");
const candidateRoutes = require("./routes/candidate.routes.js");

const app = express();

app.use(cors({
  origin:  process.env.FRONTEND_URL,
  credentials: true,
  
}));
app.use(express.json());

connectDB();
app.use("/admin", adminRoutes);
app.use("/candidate", candidateRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
