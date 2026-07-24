import { Download, ExternalLink, Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface AppCardProps {
  app: {
    id: string
    name: string
    description: string
    category: string
    platform: string
    version: string
    icon: string
    downloads: string
    rating: number
  }
}

export function AppCard({ app }: AppCardProps) {
  return (
    <Card className="flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border/50">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-3xl border border-border/50">
            {app.icon}
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
            <span className="font-semibold text-foreground">{app.rating}</span>
          </div>
        </div>
        <CardTitle className="text-xl leading-tight">{app.name}</CardTitle>
        <CardDescription className="text-sm leading-relaxed">{app.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="secondary" className="font-normal">
            {app.category}
          </Badge>
          <Badge variant="outline" className="font-normal">
            {app.platform}
          </Badge>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>v{app.version}</span>
          <span>{app.downloads} downloads</span>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 pt-4 border-t border-border/50">
        <Button className="flex-1" size="default">
          <Download className="h-4 w-4 mr-2" />
          Install
        </Button>
        <Button variant="outline" size="default">
          <ExternalLink className="h-4 w-4 mr-2" />
          Details
        </Button>
      </CardFooter>
    </Card>
  )
}
