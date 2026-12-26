import {
    Body, Controller, Get, Patch, Param, Post, UseGuards, UseInterceptors,
    ParseIntPipe, BadRequestException,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { StoreAccessGuard } from './store-access.guard';
import { OrderResponseInterceptor } from './order-response.interceptor';

@Controller('orders')
export class OrdersController {
    constructor(private ordersService: OrdersService) {}

    @Post()
    @UseGuards(StoreAccessGuard)
    @UseInterceptors(OrderResponseInterceptor)
    createOrder(@Body() orderData: any) {
        if (!orderData.customerName || !orderData.email || !orderData.phone || !orderData.product) {
            throw new BadRequestException('Please fill all required fields');
        }

        return this.ordersService.createOrder(orderData);
    }

    @Get()
    getOrders() {
        return this.ordersService.findAll();
    }

    @Patch(':id/status')
    updateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body('status') status: string,
    ) {
        if (!status) {
            throw new BadRequestException('Status is required');
        }

        return this.ordersService.updateStatus(id, status);
    }
}
