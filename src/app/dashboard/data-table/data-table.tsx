
"use client"

import { useState, type FormEvent } from "react"
import {
  useTable,
  type ColumnDef,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { features, type DataTableFeatures } from "./data-table-features"
import { DataTablePagination } from "./data-table-pagination"
import type { ProductTableType } from "./columns"

interface DataTableProps {
  columns: ColumnDef<DataTableFeatures, ProductTableType>[]
  data: ProductTableType[]
}

type ProductDraft = {
  sku: string
  title: string
  price: string
  category: string
  stock: string
}

export function DataTable({
  columns,
  data,
}: DataTableProps) {
  const [products, setProducts] = useState(data)
  const [editingProduct, setEditingProduct] = useState<ProductDraft | null>(null)
  const [editError, setEditError] = useState<string | null>(null)
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] =
    useState<ColumnVisibilityState>({})
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [globalFilter, setGlobalFilter] = useState("")

  const table = useTable({
    features,
    data: products,
    columns,
    getRowId: (product) => product.sku,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: "includesString",
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
  })

  function startEditing(product: ProductTableType) {
    setEditingProduct({
      sku: product.sku,
      title: product.title,
      price: String(product.price),
      category: product.category,
      stock: String(product.stock),
    })
    setEditError(null)
  }

  function deleteProduct(product: ProductTableType) {
    setProducts((current) =>
      current.filter((item) => item.sku !== product.sku),
    )
    setRowSelection((current) => {
      const next = { ...current }
      delete next[product.sku]
      return next
    })
  }

  function updateProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editingProduct) return

    const title = editingProduct.title.trim()
    const category = editingProduct.category.trim()
    const price = Number(editingProduct.price)
    const stock = Number(editingProduct.stock)

    if (
      !title ||
      !category ||
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      setEditError("Enter a name, category, valid amount, and whole-number stock.")
      return
    }

    setProducts((current) =>
      current.map((product) =>
        product.sku === editingProduct.sku
          ? { ...product, title, category, price, stock }
          : product,
      ),
    )
    setEditingProduct(null)
    setEditError(null)
    table.resetRowSelection(true)
  }

  return (
    <div>
      <div className="flex items-center gap-2 py-4">
        <Input
          aria-label="Search products"
          placeholder="Search products..."
          value={table.state.globalFilter ?? ""}
          onChange={(event) => {
            table.setGlobalFilter(event.target.value)
            table.firstPage()
          }}
          className="max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" className="ml-auto">
                Columns
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    className="capitalize"
                    onCheckedChange={(checked) =>
                      column.toggleVisibility(checked)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                ))}
                <TableHead>Actions</TableHead>
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                  <TableCell className="space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => startEditing(row.original)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteProduct(row.original)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getVisibleFlatColumns().length + 1}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination table={table} />
      <Dialog
        open={editingProduct !== null}
        onOpenChange={(open) => {
          if (!open) {
            setEditingProduct(null)
            setEditError(null)
          }
        }}
      >
        <DialogContent>
          <form className="space-y-4" onSubmit={updateProduct}>
            <DialogHeader>
              <DialogTitle>Edit product</DialogTitle>
              <DialogDescription>
                Update the product details below.
              </DialogDescription>
            </DialogHeader>
            {editingProduct && (
              <div className="grid gap-3">
                <label className="grid gap-1 text-sm">
                  Name
                  <Input
                    required
                    value={editingProduct.title}
                    onChange={(event) =>
                      setEditingProduct({
                        ...editingProduct,
                        title: event.target.value,
                      })
                    }
                  />
                </label>
                <label className="grid gap-1 text-sm">
                  Amount
                  <Input
                    required
                    min="0"
                    step="0.01"
                    type="number"
                    value={editingProduct.price}
                    onChange={(event) =>
                      setEditingProduct({
                        ...editingProduct,
                        price: event.target.value,
                      })
                    }
                  />
                </label>
                <label className="grid gap-1 text-sm">
                  Category
                  <Input
                    required
                    value={editingProduct.category}
                    onChange={(event) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: event.target.value,
                      })
                    }
                  />
                </label>
                <label className="grid gap-1 text-sm">
                  Stock quantity
                  <Input
                    required
                    min="0"
                    step="1"
                    type="number"
                    value={editingProduct.stock}
                    onChange={(event) =>
                      setEditingProduct({
                        ...editingProduct,
                        stock: event.target.value,
                      })
                    }
                  />
                </label>
              </div>
            )}
            {editError && (
              <p className="text-sm text-destructive" role="alert">
                {editError}
              </p>
            )}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setEditingProduct(null)
                  setEditError(null)
                }}
              >
                Cancel
              </Button>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
