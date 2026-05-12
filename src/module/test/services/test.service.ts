import { Injectable } from '@nestjs/common';
import { ITest, ITestCreate, ITestUpdate } from '../interfaces/test.interface';
import { testData } from '../../../data/test.data';

@Injectable()
export class TestService {
  constructor() {}

  async findTestData(): Promise<ITest[]> {
    return testData;
  }

  async findTestDataById(id: string): Promise<ITest> {
    return testData.find((test) => test.id === id);
  }

  async createTestData(testData: ITestCreate) {
    const newData = {
      ...testData,
      id: 4,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
    };
    console.log(newData);
    return newData;
  }

  async updateTestData(testData: ITestUpdate) {
    const updatedData = {
      ...testData,
    };
    console.log(testData);
    return updatedData;
  }
}
