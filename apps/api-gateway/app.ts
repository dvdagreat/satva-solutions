import express from "express";
import { V1Router } from "./routers/v1-router";
import { ErrorHandler } from "@satva/middleware/error-handler";
import { handleRequestThrottling } from "@satva/middleware/handle-throttling";

const app = express();
const PORT = process.env.PORT || 5000;

// This can be done before or after user authentication as per requirement. (before authentication when there is machine/ip based throttling)
// also can be applied at
// 1. api version level (v1, v2, etc)
// 2. request level (machine based throttling)
// 3. resource level (only throttle for invoice, etc)
// 4. endpoint level (only throttle for create invoice endpoint)
app.use(handleRequestThrottling);

app.use("/v1", V1Router);

// centralized error handling
app.use(ErrorHandler);

app.listen(PORT);
