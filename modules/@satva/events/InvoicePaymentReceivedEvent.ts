export type IInvoicePaymentReceivedEventParams = {
  invoiceId: string;
  paymentDate: Date;
};

export class InvoicePaymentReceivedEvent {
  private _invoiceId: string;
  public get invoiceId() {
    return this._invoiceId;
  }

  private _paymentDate: Date;
  public get paymentDate() {
    return this._paymentDate;
  }

  constructor(data: IInvoicePaymentReceivedEventParams) {
    this._invoiceId = data?.invoiceId;
    this._paymentDate = data?.paymentDate;
  }
}
