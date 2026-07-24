"use client"

import { useState } from "react"
import { ChevronDown, Folder, Shield, Laptop, Database, Cloud, FileText, Settings, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "All Applications", icon: Folder },
  { id: "security", label: "Security", icon: Shield },
  { id: "productivity", label: "Productivity", icon: Laptop },
  { id: "database", label: "Database", icon: Database },
  { id: "cloud", label: "Cloud Services", icon: Cloud },
  { id: "documentation", label: "Documentation", icon: FileText },
  { id: "utilities", label: "Utilities", icon: Settings },
  { id: "development", label: "Development", icon: Wrench },
]

const platforms = [
  { id: "windows", label: "Windows" },
  { id: "macos", label: "macOS" },
  { id: "linux", label: "Linux" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
]

export function Sidebar() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showPlatforms, setShowPlatforms] = useState(true)

  return (
    <aside className="w-72 border-r border-border bg-card/50 h-[calc(100vh-4rem)] overflow-y-auto">
      <div className="p-6 space-y-8">
        <div>
          <h3 className="font-semibold text-sm text-foreground mb-4 uppercase tracking-wide">Categories</h3>
          <div className="space-y-1">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-10",
                    selectedCategory === category.id &&
                      "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary",
                  )}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm">{category.label}</span>
                </Button>
              )
            })}
          </div>
        </div>

        <div>
          <button
            onClick={() => setShowPlatforms(!showPlatforms)}
            className="flex items-center justify-between w-full mb-4 group"
          >
            <h3 className="font-semibold text-sm text-foreground uppercase tracking-wide">Platform</h3>
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform text-muted-foreground group-hover:text-foreground",
                showPlatforms && "rotate-180",
              )}
            />
          </button>
          {showPlatforms && (
            <div className="space-y-3">
              {platforms.map((platform) => (
                <div key={platform.id} className="flex items-center gap-3">
                  <Checkbox id={platform.id} />
                  <Label htmlFor={platform.id} className="text-sm font-normal cursor-pointer">
                    {platform.label}
                  </Label>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
