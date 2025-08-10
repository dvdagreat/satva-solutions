import type { InvoiceService } from "./invoice.service";
import type { IInvoicePaymentReceivedEventParams } from "@satva/events/InvoicePaymentReceivedEvent";

export class InvoiceEventListener {
  constructor(private service: InvoiceService) {}

  public async InvoicePaymentReceivedEvent(event: IInvoicePaymentReceivedEventParams) {
    // update the invoice and payment details using the service
  }
}
