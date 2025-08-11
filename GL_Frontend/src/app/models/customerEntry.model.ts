export interface CustomerEntry {
  id: number;
  carNumberPlate: string;
  entryDateTime: string|number|Date;
  fuelType: string;
  fuelQuantity: number;
  totalCost: number;
  carImageUrl: string;
  fuelMeterImageUrl: string;
  username:string;
}