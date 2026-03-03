"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ZoneCard } from "@/components/zones/zone-card";
import { zones as initialZones } from "@/lib/constants";

export default function ZonesPage() {
  const router = useRouter();
  const [zones, setZones] = useState(initialZones);
  const [search, setSearch] = useState("");

  const filteredZones = useMemo(() => {
    if (!search) return zones;
    return zones.filter((z) => z.name.toLowerCase().includes(search.toLowerCase()));
  }, [zones, search]);

  const handleDelete = (id: string) => {
    setZones((prev) => prev.filter((z) => z.id !== id));
  };

  const handleCreateZone = () => {
    router.push("/zones/create");
  };

  return (
    <div className="h-full pr-4 pb-4">
      {/* Blue-bordered card wrapper */}
      <div className="bg-background rounded border border-primary h-full overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 shrink-0">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h1 className="text-2xl font-bold tracking-tight">Zones</h1>
            <Button className="shrink-0" onClick={handleCreateZone}>
              <Plus className="h-4 w-4 mr-1.5" />
              New Zone
            </Button>
          </div>
        </div>

        {/* Content area with scroll */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredZones.map((zone) => (
              <ZoneCard key={zone.id} zone={zone} onDelete={handleDelete} />
            ))}
          </div>

          {filteredZones.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                No zones found{search ? ` matching "${search}"` : ""}.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
