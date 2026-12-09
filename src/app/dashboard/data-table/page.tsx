
import { columns, ProductTableType } from "./columns"
import { DataTable } from "./data-table"
import { DUMMYJSON_BASE_URL } from "@/lib/dummyjson"

async function getData(): Promise<ProductTableType[]> {
  const response = await fetch(`${DUMMYJSON_BASE_URL}/products`);
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
  }

  const productData: { products: ProductTableType[] } = await response.json();
  return productData.products;
} 

export default async function DemoPage() {
  const data = await getData()
  console.log(`====> data table : `, data)

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}