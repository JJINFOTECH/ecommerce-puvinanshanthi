export class BannerResponseDto {
  id!: string;
  title!: string;
  description?: string;
  imageUrl?: string;
  category?: string;
  startDate?: Date;
  endDate?: Date;
  status?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class PaginatedBannerResponseDto {
  data!: BannerResponseDto[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}