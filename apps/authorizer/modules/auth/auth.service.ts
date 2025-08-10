import type { AuthRepo } from "./auth.repo";
import { UserRegisteredEvent } from "@satva/events/UserRegisteredEvent";
import { EventEmitter } from "@satva/events/EventEmitter";

export class AuthService {
  constructor(private repo: AuthRepo) {}

  public async register() {
    const result = await this.repo.createUser();

    await EventEmitter.emit(
      new UserRegisteredEvent({
        email: "user@satva.com",
        userId: "w3e-fcv-5ds-dc5",
      })
    );

    return;
  }
}
