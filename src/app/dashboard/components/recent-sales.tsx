import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const salesData = [
  { name: "Olivia Martin", email: "olivia.martin@email.com", amount: "+$1,999.00", avatar: "https://picsum.photos/seed/sales1/40/40", fallback: "OM", hint: "woman face" },
  { name: "Jackson Lee", email: "jackson.lee@email.com", amount: "+$39.00", avatar: "https://picsum.photos/seed/sales2/40/40", fallback: "JL", hint: "man face" },
  { name: "Isabella Nguyen", email: "isabella.nguyen@email.com", amount: "+$299.00", avatar: "https://picsum.photos/seed/sales3/40/40", fallback: "IN", hint: "woman face" },
  { name: "William Kim", email: "will@email.com", amount: "+$99.00", avatar: "https://picsum.photos/seed/sales4/40/40", fallback: "WK", hint: "man face" },
  { name: "Sofia Davis", email: "sofia.davis@email.com", amount: "+$39.00", avatar: "https://picsum.photos/seed/sales5/40/40", fallback: "SD", hint: "woman face" },
];

export function RecentSales() {
  return (
    <div className="space-y-8">
      {salesData.map((sale, index) => (
        <div key={index} className="flex items-center">
          <Avatar className="h-9 w-9">
            <AvatarImage src={sale.avatar} alt="Avatar" data-ai-hint={sale.hint} />
            <AvatarFallback>{sale.fallback}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{sale.name}</p>
            <p className="text-sm text-muted-foreground">{sale.email}</p>
          </div>
          <div className="ml-auto font-medium">{sale.amount}</div>
        </div>
      ))}
    </div>
  );
}
