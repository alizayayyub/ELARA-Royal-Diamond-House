import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('orders')
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    customerName: string;

    @Column()
    email: string;

    @Column()
    phone: string;

    @Column()
    product: string;

    @Column({ type: 'text', nullable: true })
    message: string;

    @Column({ default: 'Pending' })
    status: string;

    @CreateDateColumn()
    createdAt: Date;
}
