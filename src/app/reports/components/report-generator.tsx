"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Wand2 } from "lucide-react";
import {
  generateFinancialReport,
  type GenerateFinancialReportOutput,
} from "@/ai/flows/generate-financial-report";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  timeRange: z.string().min(1, { message: "Time range is required." }),
  expenseCategories: z.string().min(1, { message: "Expense categories are required." }),
  reportFormat: z.enum(["summary", "detailed"]),
});

type FormData = z.infer<typeof formSchema>;

export function ReportGenerator() {
  const [report, setReport] = useState<GenerateFinancialReportOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      timeRange: "last quarter",
      expenseCategories: "Salaries, Marketing, Office Supplies",
      reportFormat: "summary",
    },
  });

  async function onSubmit(values: FormData) {
    setIsLoading(true);
    setError(null);
    setReport(null);
    try {
      const result = await generateFinancialReport(values);
      setReport(result);
    } catch (e) {
      setError("Failed to generate report. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
                <FormField
                    control={form.control}
                    name="timeRange"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Time Range</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., 'last month', '2023'" {...field} />
                        </FormControl>
                        <FormDescription>
                            Specify the time range for the report.
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="expenseCategories"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Expense Categories</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., 'Salaries, Rent'" {...field} />
                        </FormControl>
                        <FormDescription>
                            Comma-separated list of expense categories.
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <FormField
                control={form.control}
                name="reportFormat"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Report Format</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger className="w-full md:w-1/2">
                            <SelectValue placeholder="Select a format" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="summary">Summary</SelectItem>
                        <SelectItem value="detailed">Detailed</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormDescription>
                        Choose the level of detail for your report.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
            />
          
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Generate Report
          </Button>
        </form>
      </Form>

      {isLoading && (
         <div className="space-y-4">
            <Separator />
            <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                <p className="ml-4 text-muted-foreground">Generating your report...</p>
            </div>
        </div>
      )}

      {error && (
        <div className="space-y-4">
            <Separator />
            <p className="text-destructive text-center p-8">{error}</p>
        </div>
      )}

      {report && (
        <div className="space-y-6 pt-6">
          <Separator />
          <Card>
            <CardHeader>
              <CardTitle>Generated Report</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{report.report}</p>
            </CardContent>
          </Card>
          {report.insights && (
            <Card className="bg-accent/30 border-primary/30">
              <CardHeader>
                <CardTitle>AI Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap">{report.insights}</p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
