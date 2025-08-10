export type IInvoiceCreatedEventParams = {
  invoiceId: string;
  id: string;
};

export class InvoiceCreatedEvent {
  private _id: string;
  public get id() {
    return this._id;
  }

  private _invoiceId: string;
  public get invoiceId() {
    return this._invoiceId;
  }

  // other fields as required

  constructor(data: IInvoiceCreatedEventParams) {
    this._id = data?.id;
    this._invoiceId = data?.invoiceId;

    // other fields as required
  }
}
