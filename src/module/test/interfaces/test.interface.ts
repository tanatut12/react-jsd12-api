export interface ITest {
  id: string;
  name: string;
  age: number;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
}

export interface ITestCreate extends Omit<
  ITest,
  'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
> {}

export interface ITestUpdate extends ITestCreate, Pick<ITest, 'id'> {}
