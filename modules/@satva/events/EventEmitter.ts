export class EventEmitter {
  static async emit(data: unknown, options?: unknown) {
    // perform data validation
    // reject if event data is not valid
    // emit data to event broker
    // it can be SQS, RabbitMQ, MQTT, Nats.io
  }
}
