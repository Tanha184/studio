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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const customers = [
  { name: "Liam Johnson", email: "liam@example.com", totalSpent: "$3,450.00", avatar: "https://picsum.photos/seed/cust1/40/40", fallback: "LJ", hint: "man face" },
  { name: "Olivia Smith", email: "olivia@example.com", totalSpent: "$2,780.50", avatar: "https://picsum.photos/seed/cust2/40/40", fallback: "OS", hint: "woman face" },
  { name: "Noah Williams", email: "noah@example.com", totalSpent: "$5,120.00", avatar: "https://picsum.photos/seed/cust3/40/40", fallback: "NW", hint: "man face" },
  { name: "Emma Brown", email: "emma@example.com", totalSpent: "$1,234.75", avatar: "https://picsum.photos/seed/cust4/40/40", fallback: "EB", hint: "woman face" },
  { name: "Ava Jones", email: "ava@example.com", totalSpent: "$890.20", avatar: "https://picsum.photos/seed/cust5/40/40", fallback: "AJ", hint: "woman face" },
];

export default function CustomersPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Customers</CardTitle>
          <CardDescription>Manage your customer database.</CardDescription>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Customer
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="text-right">Total Spent</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={customer.avatar} alt={customer.name} data-ai-hint={customer.hint} />
                      <AvatarFallback>{customer.fallback}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{customer.name}</span>
                  </div>
                </TableCell>
                <TableCell>{customer.email}</TableCell>
                <TableCell className="text-right">{customer.totalSpent}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
