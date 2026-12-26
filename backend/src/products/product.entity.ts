
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: true })
    number: string;

    @Column({ name: 'image_url', type: 'text', nullable: true })
    image: string;

    @Column({ nullable: true })
    alt: string;

    @Column()
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'numeric', precision: 10, scale: 2, default: 0 })
    price: number;

    @Column({ type: 'integer', default: 0 })
    stock: number;

    @Column({ name: 'created_at', type: 'timestamp', nullable: true })
    createdAt: Date;
}
