export interface SalesByRegionItem {
  [key: string]: string | number;
  region: string;
  total_sales: number;
}

export interface ProfitByCategoryItem {
  [key: string]: string | number;
  category: string;
  total_profit: number;
}

export interface ApiResponse<T> {
  data: T[];
  count: number;
}
