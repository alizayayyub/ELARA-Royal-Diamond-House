import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';

@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Order)
        private orderRepository: Repository<Order>,
    ) {}

    createOrder(orderData: any) {
        const newOrder = this.orderRepository.create({
            customerName: orderData.customerName,
            email: orderData.email,
            phone: orderData.phone,
            product: orderData.product,
            message: orderData.message || '',
            status: 'Pending',
        });

        return this.orderRepository.save(newOrder);
    }

    findAll() {
        return this.orderRepository.find({ order: { id: 'DESC' } });
    }

    async updateStatus(id: number, status: string) {
        const order = await this.orderRepository.findOne({ where: { id } });

        if (!order) {
            throw new NotFoundException('Order not found');
        }

        order.status = status;
        return this.orderRepository.save(order);
    }
}
