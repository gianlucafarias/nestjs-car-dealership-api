import { Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interfaces';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CarsService {
  private cars: Car[] = [
    {
      id: uuidv4(),
      brand: 'Toyota',
      model: 'Corolla',
      year: 2020,
    },
    {
      id: uuidv4(),
      brand: 'Honda',
      model: 'Civic',
      year: 2021,
    },
    {
      id: uuidv4(),
      brand: 'Ford',
      model: 'F150',
      year: 2022,
    },
    {
      id: uuidv4(),
      brand: 'Chevrolet',
      model: 'Camaro',
      year: 2023,
    },
  ];

  getAllCars() {
    return this.cars;
  }

  getCarById(id: string) {
    const car = this.cars.find((car: Car) => car.id === id);
    if (!car) throw new NotFoundException(`Car with ID ${id} not found`);
    return car;
  }

  createCar(body: { brand: string; model: string; year: number }) {
    const newCar = {
      id: uuidv4(),
      ...body,
    };
    this.cars.push(newCar);
    return newCar;
  }

  updateCar(id: string, body: { brand: string; model: string; year: number }) {
    const car = this.getCarById(id);
    if (!car) throw new NotFoundException(`Car with ID ${id} not found`);
    if (body.brand) car.brand = body.brand;
    if (body.model) car.model = body.model;
    if (body.year) car.year = body.year;
    return {
      message: 'Car updated successfully',
      car,
    };
  }

  deleteCar(id: string) {
    const car = this.getCarById(id);
    if (!car) throw new NotFoundException(`Car with ID ${id} not found`);
    this.cars = this.cars.filter((car: Car) => car.id !== id);
    return {
      message: 'Car deleted successfully',
      car,
    };
  }
}
