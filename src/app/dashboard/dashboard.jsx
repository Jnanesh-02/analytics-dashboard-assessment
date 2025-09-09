import { AppSidebar } from "@/components/app-sidebar";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { parseCSV, transformCSVData } from "@/lib/csv-parser";

import csvData from "./data.csv?raw";

export default function Dashboard() {
  // Parse and transform CSV data
  const parsedCSV = parseCSV(csvData);
  const data = transformCSVData(parsedCSV);

  return (
    <SidebarProvider
      style={{
        "--sidebar-width": "calc(var(--spacing) * 72)",
        "--header-height": "calc(var(--spacing) * 12)",
      }}>
      {/* <AppSidebar variant="inset" /> */}
      <SidebarInset>
        <SiteHeader />
        <main className="flex flex-1 flex-col w-full">
          <section className="@container/main flex flex-1 flex-col gap-2 w-full">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 w-full">
              {/* Responsive Section Cards */}
              <div className="w-full">
                <SectionCards data={data} />
              </div>
              {/* Responsive Chart Area */}
              <div className="w-full">
                <ChartAreaInteractive data={data} />
              </div>
              {/* Responsive Data Table */}
              <div className="w-full overflow-x-auto">
                <DataTable data={data} />
              </div>
            </div>
          </section>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
