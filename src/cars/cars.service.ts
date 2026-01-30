import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interfaces';
import { v4 as uuidv4 } from 'uuid';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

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

  createCar(createCarDto: CreateCarDto) {
    const newCar: Car = {
      id: uuidv4(),
      ...createCarDto,
    };
    this.cars.push(newCar);
    return newCar;
  }

  updateCar(id: string, updateCarDto: UpdateCarDto) {
    let carDB = this.getCarById(id);

    if (updateCarDto.id && updateCarDto.id !== id)
      throw new BadRequestException(`Car ID is not valid inside body`);

    // Filtrar solo las propiedades no undefined
    const updateData: Record<string, string | number> = {};
    if (updateCarDto.brand !== undefined) updateData.brand = updateCarDto.brand;
    if (updateCarDto.model !== undefined) updateData.model = updateCarDto.model;
    if (updateCarDto.year !== undefined) updateData.year = updateCarDto.year;

    this.cars = this.cars.map((car) => {
      if (car.id === id) {
        carDB = { ...carDB, ...updateData };
        return carDB;
      }
      return car;
    });

    return carDB;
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
