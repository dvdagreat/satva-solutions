// any event listener can be used for our purpose
// for example, RabbitMQ, Nats.io, MQTT, SQS, etc.

import { InvoiceEventListener } from "./modules/invoices/invoice.event-listener";
import { InvoiceRepo } from "./modules/invoices/invoice.repo";
import { InvoiceService } from "./modules/invoices/invoice.service";

// below code is just for example
const events = {
  InvoicePaymentReceived: "InvoicePaymentReceived",
};

const eventHandler = new InvoiceEventListener(new InvoiceService(new InvoiceRepo()));

// @ts-ignore as this line gives errors as there is no event listener implemented as of now
const eventListener = new EventListener();

eventListener.subscribe(events.InvoicePaymentReceived, eventHandler.InvoicePaymentReceivedEvent);
