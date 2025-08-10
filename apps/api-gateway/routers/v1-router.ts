import { Router } from "express";
import { InvoiceRouter } from "../modules/invoices/invoice-router";
import { CustomerRouter } from "../modules/customers/customer-router";
import { AuthRouter } from "../modules/auth/auth-router";

export const V1Router = Router();

V1Router.use("/invoices", InvoiceRouter);

V1Router.use("/customers", CustomerRouter);

// ... add other routers as needed

V1Router.use("/auth", AuthRouter);
