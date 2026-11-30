require("dotenv").config();
const connectDB = require("./config/db");
const app = require("./app");

connectDB();

const PORT = process.env.PORT || 10000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server on port ${PORT}`));


const cors = require("cors");

app.use(cors({
  origin: "https://staffsync-frontend-4eos.onrender.com", 
  credentials: true
}));


