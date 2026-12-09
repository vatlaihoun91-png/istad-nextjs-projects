'use client'

import { createColumnHelper } from "@tanstack/react-table"
import { type DataTableFeatures } from "./data-table-features"
import Image from "next/image"
import { ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"

// This type is used to define the eshape of our data.

export type ProductTableType = {
    sku: string
    title: string,
    price: number,
    category: string,
    images: string[],
    stock: number
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, ProductTableType>()

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <input
        aria-label="Select all rows on this page"
        checked={table.getIsAllPageRowsSelected()}
        className="size-4 accent-primary"
        onChange={table.getToggleAllPageRowsSelectedHandler()}
        ref={(checkbox) => {
          if (checkbox) {
            checkbox.indeterminate =
              table.getIsSomePageRowsSelected() &&
              !table.getIsAllPageRowsSelected()
          }
        }}
        type="checkbox"
      />
    ),
    cell: ({ row }) => (
      <input
        aria-label={`Select ${row.original.title}`}
        checked={row.getIsSelected()}
        className="size-4 accent-primary"
        onChange={row.getToggleSelectedHandler()}
        type="checkbox"
      />
    ),
    enableSorting: false,
    enableHiding: false,
    enableColumnFilter: false,
  }),
  columnHelper.accessor("sku", {
    header: ({ column }) => (
      <Button
        className="-ml-2"
        variant="ghost"
        onClick={column.getToggleSortingHandler()}
      >
        SKU
        <ArrowUpDown />
      </Button>
    ),
  }),
  columnHelper.accessor("images", {
    header: "IMAGE",
    cell: ({row})=> {
        const [imageOne]:string[] = row.getValue('images');
        return <Image
        src={imageOne}
        width={100}
        height={100}
        alt="productImage"
        />
    },
    enableSorting: false,
  }),
  columnHelper.accessor("title", {
    header: ({ column }) => (
      <Button
        className="-ml-2"
        variant="ghost"
        onClick={column.getToggleSortingHandler()}
      >
        Name
        <ArrowUpDown />
      </Button>
    ),
  }),

  columnHelper.accessor("price", {
    header: ({ column }) => (
      <Button
        className="-ml-2"
        variant="ghost"
        onClick={column.getToggleSortingHandler()}
      >
        Amount
        <ArrowUpDown />
      </Button>
    ),
    cell: ({ row }) => {
        const amount = parseFloat(row.getValue("price"))
        const formatted = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(amount)
        return <div className="text-right font-medium">{formatted}</div>
    },
  }),
  columnHelper.accessor("category", {
    header: ({ column }) => (
      <Button
        className="-ml-2"
        variant="ghost"
        onClick={column.getToggleSortingHandler()}
      >
        Category
        <ArrowUpDown />
      </Button>
    ),
  }),

  columnHelper.accessor("stock", {
    header: ({ column }) => (
      <Button
        className="-ml-2"
        variant="ghost"
        onClick={column.getToggleSortingHandler()}
      >
        StockQuantity
        <ArrowUpDown />
      </Button>
    ),
  }),
])