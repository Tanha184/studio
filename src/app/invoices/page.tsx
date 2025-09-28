import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const invoices = [
  { id: "INV001", customer: "Liam Johnson", date: "2023-10-23", status: "Paid", total: "$250.00" },
  { id: "INV002", customer: "Olivia Smith", date: "2023-10-24", status: "Pending", total: "$150.00" },
  { id: "INV003", customer: "Noah Williams", date: "2023-10-25", status: "Paid", total: "$350.00" },
  { id: "INV004", customer: "Emma Brown", date: "2023-10-26", status: "Draft", total: "$450.00" },
  { id: "INV005", customer: "Ava Jones", date: "2023-10-27", status: "Overdue", total: "$550.00" },
];

export default function InvoicesPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Invoices</CardTitle>
          <CardDescription>Manage your invoices and view their status.</CardDescription>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Create Invoice
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.id}</TableCell>
                <TableCell>{invoice.customer}</TableCell>
                <TableCell>{invoice.date}</TableCell>
                <TableCell>
                  <Badge variant={
                    invoice.status === 'Paid' ? 'default' :
                    invoice.status === 'Pending' ? 'secondary' :
                    invoice.status === 'Overdue' ? 'destructive' :
                    'outline'
                  } className={invoice.status === 'Paid' ? 'bg-primary text-primary-foreground' : ''}>
                    {invoice.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{invoice.total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
