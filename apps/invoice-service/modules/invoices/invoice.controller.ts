import { NextFunction, Request, Response } from "express";
import type { InvoiceService } from "./invoice.service";
import { ICreateInvoiceParams } from "./types";

export class InvoiceController {
  constructor(private service: InvoiceService) {}

  public async getInvoiceById(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    // return reponse
  }

  public async searchInvoices(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    // return reponse
  }

  public async createInvoice(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    const input: ICreateInvoiceParams = {};

    const result = await this.service.createInvoice(input);
    // return reponse

    return res.json(result); // return formatResult(res, result) if we need a specific format for result
  }

  public async updateInvoiceById(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    // return reponse
  }

  public async deleteInvoice(req: Request, res: Response, next: NextFunction) {
    // access request and call the service method
    // return reponse
  }
}
