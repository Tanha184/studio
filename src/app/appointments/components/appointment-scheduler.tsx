"use client";

import React, { useState, useEffect } from "react";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";

const appointments = [
  { time: "10:00 AM - 11:00 AM", title: "Meeting with John D.", description: "Discuss Q4 projections." },
  { time: "01:00 PM - 02:00 PM", title: "Lunch with Sarah L.", description: "Client relationship building." },
  { time: "03:30 PM - 04:00 PM", title: "Quick Sync with Dev Team", description: "Project Phoenix update." },
];

export function AppointmentScheduler() {
    const [date, setDate] = useState<Date | undefined>();
    const [todayString, setTodayString] = useState('');

    useEffect(() => {
        const now = new Date();
        setDate(now);
        setTodayString(now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
    }, []);

    return (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                <CardTitle>Appointments</CardTitle>
                <CardDescription>Schedule and manage your appointments.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Schedule
                </Button>
            </CardHeader>
            <CardContent className="flex justify-center p-4">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                />
            </CardContent>
            </Card>
        </div>
        <div>
            <Card>
            <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
                <CardDescription>
                    {todayString || 'Loading...'}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                {appointments.map((appt, index) => (
                    <div key={index} className="flex items-start gap-4">
                    <div className="text-sm text-muted-foreground whitespace-nowrap pt-0.5">{appt.time}</div>
                    <div className="space-y-1">
                        <p className="font-medium">{appt.title}</p>
                        <p className="text-sm text-muted-foreground">{appt.description}</p>
                    </div>
                    </div>
                ))}
                </div>
            </CardContent>
            </Card>
        </div>
        </div>
    );
}
