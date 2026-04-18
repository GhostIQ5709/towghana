import { IndexedEntity } from "./core-utils";
import type { TowRequest, TowStatus, Driver, User } from "@shared/types";
import { MOCK_USERS } from "@shared/mock-data";
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "" };
  static seedData = MOCK_USERS;
}
export class TowRequestEntity extends IndexedEntity<TowRequest> {
  static readonly entityName = "tow-request";
  static readonly indexName = "tow-requests";
  static readonly initialState: TowRequest = {
    id: "",
    customerId: "",
    customerName: "Guest",
    pickup: { lat: 0, lng: 0, address: "" },
    dropoff: { lat: 0, lng: 0, address: "" },
    vehicleType: "small",
    price: 0,
    status: "searching",
    createdAt: 0
  };
  async accept(driver: Driver): Promise<TowRequest> {
    return this.mutate(s => ({
      ...s,
      status: "accepted",
      driverId: driver.id,
      driver: driver
    }));
  }
  async updateStatus(status: TowStatus): Promise<TowRequest> {
    return this.mutate(s => ({ ...s, status }));
  }
}