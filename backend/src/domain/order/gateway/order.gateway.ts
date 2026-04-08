import { Order, OrderStatus } from "../entity/order.entity";

export interface OrderGateway {
    create(order: Order): Promise<void>;
    findById(id: string): Promise<Order | null>;
    findByStripeSessionId(sessionId: string): Promise<Order | null>;
    findByGoalId(goalId: string): Promise<Order | null>;
    updateStatus(id: string, status: OrderStatus): Promise<void>;
}