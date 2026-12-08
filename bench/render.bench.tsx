import { renderToString } from "react-dom/server";
import { test } from "vitest";
import SalesManagement from "../.bench-app/App";
import { Button } from "../.bench-app/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../.bench-app/components/ui/table";

interface Sale {
  id: number;
  product: string;
  quantity: number;
  price: number;
}

function makeSales(count: number): Sale[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    product: `Product ${i + 1}`,
    quantity: (i * 7) % 50,
    price: 10 + ((i * 13) % 500),
  }));
}

function SalesTable({ sales }: { sales: Sale[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Product</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sales.map((sale) => (
          <TableRow key={sale.id}>
            <TableCell>{sale.id}</TableCell>
            <TableCell>{sale.product}</TableCell>
            <TableCell>{sale.quantity}</TableCell>
            <TableCell>{sale.price}</TableCell>
            <TableCell>
              <Button variant="destructive" size="sm">
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const sales100 = makeSales(100);

test("render", async ({ bench }) => {
  await bench.compare(
    bench("SalesManagement page", () => {
      renderToString(<SalesManagement />);
    }),
    bench("ui/table sales table, 100 rows", () => {
      renderToString(<SalesTable sales={sales100} />);
    }),
  );
});
