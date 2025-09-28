import { ReportGenerator } from "./components/report-generator";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Financial Report Generator</CardTitle>
          <CardDescription>
            Use our AI-powered tool to generate custom financial reports based on your needs.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <ReportGenerator />
        </CardContent>
      </Card>
    </div>
  );
}
