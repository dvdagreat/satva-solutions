import { Router } from "express";
import { InvoiceRouter } from "../modules/invoices/invoice.router";

export const V1Router = Router();

V1Router.use("/invoices", InvoiceRouter);
