import { Request, Response, Router } from "express";
import { InvoiceController } from "./invoice.controller";
import { InvoiceService } from "./invoice.service";
import { InvoiceRepo } from "./invoice.repo";

export const InvoiceRouter = Router();

const controller = new InvoiceController(new InvoiceService(new InvoiceRepo()));

InvoiceRouter.get("/:id", controller.getInvoiceById);

InvoiceRouter.get("/", controller.searchInvoices);

InvoiceRouter.post("/", controller.createInvoice);

InvoiceRouter.put("/:id", controller.updateInvoiceById);

InvoiceRouter.delete("/:id", controller.deleteInvoice);
