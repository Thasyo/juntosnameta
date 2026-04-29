import { Order, OrderStatus } from "../../src/domain/order/entity/order.entity";
import type { OrderGateway } from "../../src/domain/order/gateway/order.gateway";

export class OrderGatewayMock implements OrderGateway {
    public orders: Order[] = [];

    public createCalled = false;
    public updateStatusCalled = false;
    public updateStatusCalledWith: { id: string; status: OrderStatus } | null = null;

    public orderToReturnBySession: Order | null = null;
    public orderToReturnByGoal: Order | null = null;

    async create(order: Order): Promise<void> {
        this.createCalled = true;
        this.orders.push(order);
    }

    async findById(id: string): Promise<Order | null> {
        return this.orders.find(o => o.getId() === id) ?? null;
    }

    async findByStripeSessionId(sessionId: string): Promise<Order | null> {
        return this.orderToReturnBySession;
    }

    async findByGoalId(goalId: string): Promise<Order | null> {
        return this.orderToReturnByGoal;
    }

    async updateStatus(id: string, status: OrderStatus): Promise<void> {
        this.updateStatusCalled = true;
        this.updateStatusCalledWith = { id, status };
    }
}
