import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import connectDB from "./configs/db.js";
import "dotenv/config";
import userRouter from "./routes/userRoute.js";
import sellerRouter from "./routes/sellerRoute.js";
import connectCloudinary from "./configs/cloudinary.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import addressRouter from "./routes/addressRoute.js";
import orderRouter from "./routes/orderRoute.js";
import { stripeWebhooks } from "./controllers/orderController.js";


const app = express();
const port = process.env.PORT || 6001;

await connectDB();
await connectCloudinary();



// Allowed multiple origins
// const allowedOrigins = [
//   "https://grocery-six-kappa.vercel.app",
//   "http://localhost:5173",
// ];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);

      if (
        origin === "https://greencart-frontend-two-umber.vercel.app" ||
        origin === "http://localhost:5173"
      ) {
        callback(null, origin);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.options("/", cors());


// Stripe Webhook
app.post(
  "/stripe",
  express.raw({ type: "application/json" }),
  stripeWebhooks
);


// Middlerware configuration
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());
// app.use(
//   cors({
//     origin: allowedOrigins,
//     credentials: true,
//   })
// );

app.get("/", (req, res) => {
  res.send("API is Working");
});

app.use("/api/user", userRouter)
app.use("/api/seller", sellerRouter)
app.use("/api/product", productRouter)
app.use("/api/cart", cartRouter)
app.use("/api/address", addressRouter)
app.use("/api/order", orderRouter)


// app.listen(port, () => {
//    await connectDB();
// await connectCloudinary()
//   console.log(`Server is Running on http://localhost:${port}`);
// });


  

  app.listen(port, () => {
    console.log(`🚀 Server running on port : http://localhost${port}`);
  });







