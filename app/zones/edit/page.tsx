"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RecentBriefingsList } from "@/components/zones";

export default function EditZonePage() {
  const router = useRouter();
  const [name, setName] = useState("Basement & Parking Zone");
  const [description, setDescription] = useState("This zone is created based on the Lotus Heights");

  const handleCancel = () => {
    router.push("/zones");
  };

  const handleSave = () => {
    // TODO: Implement save logic
    console.log("Saving zone:", { name, description });
    router.push("/zones");
  };

  return (
    <div className="h-full lg:p-4">
      {/* Blue-bordered card wrapper - Only on desktop */}
      <div className="bg-background lg:rounded lg:border lg:border-primary h-full overflow-hidden flex">
        {/* Main content area */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Header */}
          <div className="p-4 lg:p-6 shrink-0">
            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">Edit Zone</h1>
          </div>

          {/* Content area */}
          <div className="flex-1 overflow-y-auto">
            <div className="grid lg:grid-cols-2 gap-6 p-4 lg:p-6">
              {/* Left column - Edit Form */}
              <div className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name<span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="max-w-md"
                  />
                </div>

                {/* Description Field */}
                <div>
                  <label htmlFor="description" className="block text-sm font-medium mb-2">
                    Description
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={6}
                    className="flex w-full max-w-md rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                    className="min-w-[100px]"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    disabled={!name.trim()}
                    className="min-w-[100px]"
                  >
                    Save
                  </Button>
                </div>
              </div>

              {/* Right column - Recent Daily Briefings */}
              <div className="lg:border-l lg:pl-6">
                <div className="mb-4">
                  <h2 className="text-lg font-semibold mb-4">Recent Daily Briefings</h2>
                  {/* Search bar */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search" 
                      className="pl-9 h-10" 
                    />
                  </div>
                </div>

                {/* Recent briefings list */}
                <RecentBriefingsList zoneName="Basement & Parking Zone" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
