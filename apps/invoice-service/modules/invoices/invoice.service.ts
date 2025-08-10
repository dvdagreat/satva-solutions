import type { InvoiceRepo } from "./invoice.repo";
import type { ICreateInvoiceParams } from "./types";
import { EventEmitter } from "@satva/events/EventEmitter";
import { InvoiceCreatedEvent } from "@satva/events/InvoiceCreatedEvent";

export class InvoiceService {
  constructor(private repo: InvoiceRepo) {}

  public async createInvoice(data: ICreateInvoiceParams) {
    // create invoice using repository
    const createdInvoice = this.repo.createInvoice(data);

    // send "InvoiceCreate" notification to message broker
    try {
      await EventEmitter.emit(
        new InvoiceCreatedEvent({
          id: "q4r-w4er-23rt-f4w",
          invoiceId: "user-recognisable-id",
        })
      );
    } catch (error) {
      console.error(error);
    }
  }
}
