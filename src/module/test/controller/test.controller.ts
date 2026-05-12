import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { TestService } from '../services/test.service';
import { CreateTestDto, UpdateTestDto } from '../dto/create-test.dto';

@Controller('test')
export class TestController {
  constructor(private readonly testService: TestService) {}

  @Get()
  async getTestData() {
    try {
      return await this.testService.findTestData();
    } catch (error) {
      throw new HttpException(
        error?.message || 'Failed to get test data',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get(':id')
  async getTestDataById(@Param('id') id: string) {
    try {
      const data = await this.testService.findTestDataById(id);
      if (!data) {
        throw new HttpException('Test data not found', HttpStatus.NOT_FOUND);
      }
      return data;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        error?.message || 'Failed to get test data by id',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post()
  async createTestData(@Body() payload: CreateTestDto) {
    try {
      return await this.testService.createTestData(payload);
    } catch (error) {
      throw new HttpException(
        error?.message || 'Failed to create test data',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Put()
  async updateTestData(@Body() payload: UpdateTestDto) {
    try {
      return await this.testService.updateTestData(payload);
    } catch (error) {
      throw new HttpException(
        error?.message || 'Failed to update test data',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
