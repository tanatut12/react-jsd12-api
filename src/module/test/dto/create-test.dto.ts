export class CreateTestDto {
  name: string;
  age: number;
  imageUrl: string;
}

export class UpdateTestDto extends CreateTestDto {
  id: string;
}
