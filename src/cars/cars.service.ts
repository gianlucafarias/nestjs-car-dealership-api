import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class CarsService {
  private cars = [
    {
      id: 1,
      brand: 'Toyota',
      model: 'Corolla',
      year: 2020,
    },
    {
      id: 2,
      brand: 'Honda',
      model: 'Civic',
      year: 2021,
    },
    {
      id: 3,
      brand: 'Ford',
      model: 'F150',
      year: 2022,
    },
    {
      id: 4,
      brand: 'Chevrolet',
      model: 'Camaro',
      year: 2023,
    },
  ];

  getAllCars() {
    return this.cars;
  }

  getCarById(id: number) {
    const car = this.cars.find((car: { id: number }) => car.id === id);
    if (!car) throw new NotFoundException(`Car with ID ${id} not found`);
    return car;
  }

  createCar(body: { brand: string; model: string; year: number }) {
    const newCar = {
      id: this.cars.length + 1,
      ...body,
    };
    this.cars.push(newCar);
    return newCar;
  }

  updateCar(id: number, body: { brand: string; model: string; year: number }) {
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

  deleteCar(id: number) {
    const car = this.getCarById(id);
    if (!car) throw new NotFoundException(`Car with ID ${id} not found`);
    this.cars = this.cars.filter((car: { id: number }) => car.id !== id);
    return {
      message: 'Car deleted successfully',
      car,
    };
  }
}
