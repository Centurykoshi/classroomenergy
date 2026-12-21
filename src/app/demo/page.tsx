"use client";

import Link from "next/link";
import { useState } from "react";
import { DashboardFilters } from "@/Components/dashboard/dashboard-filters";
import { DashboardStats } from "@/Components/dashboard/dashboard-stats";
import type { DashboardFilter } from "@/Components/dashboard/types";
import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";

const fixtures = [
  { id: "art", name: "Art Studio", lightOn: true, locked: false, description: "An example room with its light on." },
  { id: "read", name: "Reading Room", lightOn: false, locked: true, description: "An example room with a manual-off lock." },
] as const;

export default function DemoPage() {
  const [filter, setFilter] = useState<DashboardFilter>("all");
  const total = fixtures.length;
  const on = fixtures.filter((room) => room.lightOn).length;
  const locked = fixtures.filter((room) => room.locked).length;
  const rooms = fixtures.filter((room) =>
    filter === "all" || (filter === "on" && room.lightOn) ||
    (filter === "off" && !room.lightOn) || (filter === "locked" && room.locked),
  );

  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-6 px-4 py-8 sm:px-8">
      <header className="space-y-3">
        <Button asChild variant="ghost"><Link href="/">Back to home</Link></Button>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">Read-only demo</p>
        <h1 className="text-3xl font-bold sm:text-4xl">Classroom Energy Dashboard</h1>
        <p className="max-w-2xl text-muted-foreground">
          Explore two sample classrooms without signing in. The numbers and states are simulated; this page cannot connect to or control lights or sensors.
        </p>
      </header>
      <DashboardStats total={total} onCount={on} lockedCount={locked} blockedToday={1} />
      <section className="space-y-4" aria-label="Sample classrooms">
        <DashboardFilters activeFilter={filter} counts={{ all: total, on, off: total - on, locked }} onChange={setFilter} />
        <p role="status" className="text-sm text-muted-foreground">Showing {rooms.length} of {total} sample classrooms</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {rooms.map((room) => (
            <Card key={room.id}>
              <CardHeader><CardTitle><h2>{room.name}</h2></CardTitle></CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">{room.description}</p>
                <p className="font-semibold">Light {room.lightOn ? "ON" : "OFF"}{room.locked ? " · Locked" : ""}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
