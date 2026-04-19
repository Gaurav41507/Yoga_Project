const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const AppError = require("./utils/appError.js");
const db = require("./database/db.js");
const adminRouter = require("./routers/admin_router.js");
const userRouter = require("./routers/user_router.js")
const globalRouter = require("./routers/handleRouter.js")
const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/admins", adminRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/global", globalRouter);

app.get("/health", (req, res) => {
  res.status(200).send("API server up");
});

// Global error handler (uncomment when implemented)
// app.use(globalErrorHandler);

module.exports = app;

