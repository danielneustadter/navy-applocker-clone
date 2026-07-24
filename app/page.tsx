import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { AppGrid } from "@/components/app-grid"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8 lg:p-12">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10">
              <h1 className="text-4xl font-bold text-foreground mb-3 text-balance">Air Force AppLocker</h1>
              <p className="text-lg text-muted-foreground text-pretty">
                Discover and install approved applications for Air Force personnel
              </p>
            </div>
            <AppGrid />
          </div>
        </main>
      </div>
    </div>
  )
}
