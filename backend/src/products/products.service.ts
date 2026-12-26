import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';

@Injectable()
export class ProductsService implements OnModuleInit {
    constructor(
        @InjectRepository(Product)
        private productRepository: Repository<Product>,
    ) {}

    async onModuleInit() {
        const count = await this.productRepository.count();

        if (count === 0) {
            const products = [
                {
                    number: '01 / ROYAL RINGS',
                    image: 'https://images.pexels.com/photos/32792085/pexels-photo-32792085.jpeg?auto=compress&cs=tinysrgb&w=1200',
                    alt: 'Royal Diamond Ring',
                    name: 'The Crown Ring',
                    description: 'A statement of brilliance, crafted for unforgettable occasions.',
                },
                {
                    number: '02 / NECKLACES',
                    image: 'https://images.pexels.com/photos/24815712/pexels-photo-24815712.jpeg?auto=compress&cs=tinysrgb&w=1200',
                    alt: 'Royal Diamond Necklace',
                    name: 'Emerald Éclat',
                    description: 'A graceful expression of emerald, diamonds and royal sophistication.',
                },
                {
                    number: '03 / EARRINGS',
                    image: 'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&cs=tinysrgb&w=1200',
                    alt: 'Royal Diamond Earrings',
                    name: 'Imperial Earrings',
                    description: 'Refined silhouettes designed to capture every ray of light.',
                },
                {
                    number: '04 / SIGNATURE',
                    image: 'https://images.pexels.com/photos/7541805/pexels-photo-7541805.jpeg?auto=compress&cs=tinysrgb&w=1200',
                    alt: 'Luxury Royal Jewelry',
                    name: 'The Maharani Set',
                    description: 'A complete expression of luxury, created for the most memorable moments.',
                },
            ];

            await this.productRepository.save(products);
            console.log('ÉLARA products added to PostgreSQL database');
        }
    }

    findAll() {
        return this.productRepository.find({ order: { id: 'ASC' } });
    }
}
