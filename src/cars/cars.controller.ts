/* eslint-disable prettier/prettier */
import { BadRequestException, Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CarsService } from './cars.service';

@Controller('cars')
export class CarsController {

    constructor(
        private readonly carsService: CarsService
    ) {}

  @Get()
  getAllCars() {
    return this.carsService.getAllCars();
  }

  @Get(':id')
  getCarById(@Param('id', ParseIntPipe) id: number) {
    if (isNaN(id)) {
      throw new BadRequestException('Invalid car ID');
    }
    const car = this.carsService.getCarById(id);
   
    return car;
  }

  @Post()
  createCar(@Body() body: { brand: string, model: string, year: number }) {
    if (!body.brand || !body.model || !body.year) {
      throw new BadRequestException('Brand, model and year are required');
    }
    return this.carsService.createCar(body);
  }

  @Patch(':id')
  updateCar(@Param('id', ParseIntPipe) id: number, @Body() body: { brand: string, model: string, year: number }) {
    if (!body.brand || !body.model || !body.year) {
      throw new BadRequestException('Brand, model and year are required');
    }
    return this.carsService.updateCar(id, body);
  }

  @Delete(':id')
  deleteCar(@Param('id', ParseIntPipe) id: number) {
    if (isNaN(id)) {
      throw new BadRequestException('Invalid car ID');
    }
    return this.carsService.deleteCar(id);
  }
}
