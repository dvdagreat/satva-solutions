import express from "express";
import { V1Router } from "./routers/v1-router";
import { ErrorHandler } from "@satva/middleware/error-handler";

const app = express();
const PORT = process.env.PORT || 5000;

app.use("/v1", V1Router);

// centralized error handling
app.use(ErrorHandler);

app.listen(PORT);
