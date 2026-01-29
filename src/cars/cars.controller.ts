/* eslint-disable prettier/prettier */
import { BadRequestException, Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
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
  getCarById(@Param('id', ParseUUIDPipe) id: string) {
    return this.carsService.getCarById(id.toString());
  }

  @Post()
  createCar(@Body() body: { brand: string, model: string, year: number }) {
    if (!body.brand || !body.model || !body.year) {
      throw new BadRequestException('Brand, model and year are required');
    }
    return this.carsService.createCar(body);
  }

  @Patch(':id')
  updateCar(@Param('id', ParseUUIDPipe) id: string, @Body() body: { brand: string, model: string, year: number }) {
    if (!body.brand || !body.model || !body.year) {
      throw new BadRequestException('Brand, model and year are required');
    }
    return this.carsService.updateCar(id.toString(), body);
  }

  @Delete(':id')
  deleteCar(@Param('id', ParseUUIDPipe) id: string) {
    return this.carsService.deleteCar(id);
  }
}
