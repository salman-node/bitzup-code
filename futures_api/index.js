import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import bodyParser from "body-parser"; 
import path from "path";
import { fileURLToPath } from "url";
import rateLimit from "express-rate-limit";
import route from "./routes/api-routes.js";
//import { ipFilterMiddleware } from "./middleware/middleware.js";

dotenv.config();

const PORT = process.env.PORT || 7070;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Tell Express to trust the proxy (needed if you run behind Nginx/Load Balancer)
app.set("trust proxy", 1); // or true

// 500 requests per 5 seconds (5000 ms)    // Default 600 requests per 5 sec
const limiter = rateLimit({
  windowMs: 5000,        // 5 sec window
  max: 500,              // limit each IP to 500 requests per windowMs
  message: "Too many requests, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

app.use(express.static(path.join(__dirname, "public")));

const corsOptions = {
  origin: "*",
  methods: "GET,POST",
  optionsSuccessStatus: 200,
};

//app.use(ipFilterMiddleware)
app.use(cors(corsOptions));
app.use(helmet())
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
  
//Routes
app.use("/api", route);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});