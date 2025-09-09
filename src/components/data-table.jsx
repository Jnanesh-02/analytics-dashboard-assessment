import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconCircleCheckFilled,
  IconDotsVertical,
  IconGripVertical,
  IconLayoutColumns,
  IconLoader,
  IconPlus,
  IconTrendingUp,
} from "@tabler/icons-react";
import {
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { toast } from "sonner";
import { z } from "zod";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useIsMobile } from "@/hooks/use-mobile";

export const schema = z.object({
  id: z.number(),
  header: z.string(),
  type: z.string(),
  status: z.string(),
  target: z.string(),
  limit: z.string(),
  make: z.string(),
  model: z.string(),
  city: z.string(),
  state: z.string(),
  modelYear: z.string(),
  county: z.string(),
  postalCode: z.string(),
  legislativeDistrict: z.string(),
  dolVehicleId: z.string(),
  vehicleLocation: z.string(),
  electricUtility: z.string(),
  censusTract: z.string(),
});

// Create a separate component for the drag handle
function DragHandle({ id }) {
  const { attributes, listeners } = useSortable({
    id,
  });

  return (
    <Button
      {...attributes}
      {...listeners}
      variant="ghost"
      size="icon"
      className="text-muted-foreground size-7 hover:bg-transparent">
      <IconGripVertical className="text-muted-foreground size-3" />
      <span className="sr-only">Drag to reorder</span>
    </Button>
  );
}

const columns = [
  {
    id: "drag",
    header: () => null,
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <DragHandle id={row.original.id} />
      </div>
    ),
  },
  {
    id: "select",
    header: ({ table }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
          className="rounded border-2 border-blue-400 bg-white data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500 data-[state=checked]:text-white shadow-sm transition-colors duration-150 focus:ring-2 focus:ring-blue-400"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
          className="rounded border-2 border-blue-400 bg-white data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500 data-[state=checked]:text-white shadow-sm transition-colors duration-150 focus:ring-2 focus:ring-blue-400"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "header",
    header: "VIN",
    cell: ({ row, table }) => {
      return (
        <TableCellViewer item={row.original} allData={table.options.data} />
      );
    },
    enableHiding: false,
  },
  {
    accessorKey: "make",
    header: "Make",
    cell: ({ row }) => (
      <div className="min-w-24 max-w-32">
        <Badge
          variant="outline"
          className="text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-700 bg-blue-50/60 dark:bg-blue-900/30 px-2 py-1 rounded-md font-medium text-xs whitespace-nowrap">
          {row.original.make}
        </Badge>
      </div>
    ),
  },
  {
    accessorKey: "model",
    header: "Model",
    cell: ({ row }) => (
      <div className="min-w-32 max-w-48">
        <span className="text-sm text-slate-700 dark:text-slate-200 font-medium break-words">
          {row.original.model}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "type",
    header: "EV Type",
    cell: ({ row }) => (
      <div className="min-w-40 max-w-56">
        <Badge
          variant="outline"
          className="text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-700 bg-indigo-50/60 dark:bg-indigo-900/30 px-2 py-1 rounded-md font-medium text-xs break-words">
          {row.original.type}
        </Badge>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "CAFV Eligibility",
    cell: ({ row }) => (
      <div className="min-w-48 max-w-72">
        <Badge
          variant="outline"
          className={`px-2 py-1 rounded-md font-medium flex items-center gap-1 text-xs break-words ${
            row.original.status === "Clean Alternative Fuel Vehicle Eligible"
              ? "bg-green-50/80 border-green-200 text-green-700 dark:bg-green-900/30 dark:border-green-700 dark:text-green-300"
              : "bg-yellow-50/80 border-yellow-200 text-yellow-700 dark:bg-yellow-900/30 dark:border-yellow-700 dark:text-yellow-300"
          }`}>
          {row.original.status === "Clean Alternative Fuel Vehicle Eligible" ? (
            <IconCircleCheckFilled className="fill-green-500 dark:fill-green-400 flex-shrink-0" />
          ) : (
            <IconLoader className="text-yellow-500 dark:text-yellow-400 flex-shrink-0" />
          )}
          <span className="truncate">{row.original.status}</span>
        </Badge>
      </div>
    ),
  },
  {
    accessorKey: "target",
    header: () => <div className="w-full text-right">Electric Range</div>,
    cell: ({ row }) => (
      <div className="min-w-20 max-w-24 text-right">
        <span className="text-sm text-blue-700 dark:text-blue-200 font-semibold">
          {row.original.target} mi
        </span>
      </div>
    ),
  },
  {
    accessorKey: "limit",
    header: () => <div className="w-full text-right">Base MSRP</div>,
    cell: ({ row }) => (
      <div className="min-w-20 max-w-24 text-right">
        <span className="text-sm text-indigo-700 dark:text-indigo-200 font-semibold">
          ${row.original.limit}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "city",
    header: "Location",
    cell: ({ row }) => (
      <div className="min-w-32 max-w-40">
        <span className="text-sm text-slate-700 dark:text-slate-200 font-medium break-words">
          {row.original.city}, {row.original.state}
        </span>
      </div>
    ),
  },
  {
    id: "actions",
    cell: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="data-[state=open]:bg-muted text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 flex size-8 rounded-full transition-colors"
            size="icon">
            <IconDotsVertical />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-32 rounded-lg shadow-lg">
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem>Make a copy</DropdownMenuItem>
          <DropdownMenuItem>Favorite</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];

function DraggableRow({ row, index }) {
  const { transform, transition, setNodeRef, isDragging } = useSortable({
    id: row.original.id,
  });

  return (
    <TableRow
      data-state={row.getIsSelected() && "selected"}
      data-dragging={isDragging}
      ref={setNodeRef}
      className={`relative z-0 data-[dragging=true]:z-10 data-[dragging=true]:opacity-80 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors duration-200 ${
        index % 2 === 0
          ? "bg-white/50 dark:bg-slate-900/30"
          : "bg-slate-50/30 dark:bg-slate-800/20"
      }`}
      style={{
        transform: CSS.Transform.toString(transform),
        transition: transition,
      }}>
      {row.getVisibleCells().map((cell) => (
        <TableCell
          key={cell.id}
          className="py-3 px-4 first:pl-6 last:pr-6 border-b border-slate-100/50 dark:border-slate-700/30 overflow-hidden"
          style={{
            width:
              cell.column.id === "drag"
                ? "60px"
                : cell.column.id === "select"
                  ? "60px"
                  : cell.column.id === "header"
                    ? "200px"
                    : cell.column.id === "make"
                      ? "120px"
                      : cell.column.id === "model"
                        ? "160px"
                        : cell.column.id === "type"
                          ? "180px"
                          : cell.column.id === "status"
                            ? "240px"
                            : cell.column.id === "target"
                              ? "100px"
                              : cell.column.id === "limit"
                                ? "100px"
                                : cell.column.id === "city"
                                  ? "160px"
                                  : cell.column.id === "actions"
                                    ? "80px"
                                    : "auto",
          }}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </TableRow>
  );
}

export function DataTable({ data: initialData }) {
  const [data, setData] = React.useState(() => initialData);
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] = React.useState({});
  const [columnFilters, setColumnFilters] = React.useState([]);
  const [sorting, setSorting] = React.useState([]);
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const sortableId = React.useId();
  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {})
  );

  const dataIds = React.useMemo(() => data?.map(({ id }) => id) || [], [data]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    getRowId: (row) => row.id.toString(),
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  function handleDragEnd(event) {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setData((data) => {
        const oldIndex = dataIds.indexOf(active.id);
        const newIndex = dataIds.indexOf(over.id);
        return arrayMove(data, oldIndex, newIndex);
      });
    }
  }

  return (
    <Tabs
      defaultValue="outline"
      className="w-full flex-col justify-start gap-6">
      <div className="flex items-center justify-between px-4 lg:px-6">
        <Label htmlFor="view-selector" className="sr-only">
          View
        </Label>
        <Select defaultValue="outline">
          <SelectTrigger
            className="flex w-fit @4xl/main:hidden"
            size="sm"
            id="view-selector">
            <SelectValue placeholder="Select a view" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="outline">Outline</SelectItem>
            <SelectItem value="past-performance">Past Performance</SelectItem>
            <SelectItem value="key-personnel">Key Personnel</SelectItem>
            <SelectItem value="focus-documents">Focus Documents</SelectItem>
          </SelectContent>
        </Select>
        <TabsList className="**:data-[slot=badge]:bg-muted-foreground/30 hidden **:data-[slot=badge]:size-5 **:data-[slot=badge]:rounded-full **:data-[slot=badge]:px-1 @4xl/main:flex">
          <TabsTrigger value="outline">Outline</TabsTrigger>
          <TabsTrigger value="past-performance">
            Past Performance <Badge variant="secondary">3</Badge>
          </TabsTrigger>
          <TabsTrigger value="key-personnel">
            Key Personnel <Badge variant="secondary">2</Badge>
          </TabsTrigger>
          <TabsTrigger value="focus-documents">Focus Documents</TabsTrigger>
        </TabsList>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <IconLayoutColumns />
                <span className="hidden lg:inline">Customize Columns</span>
                <span className="lg:hidden">Columns</span>
                <IconChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {table
                .getAllColumns()
                .filter(
                  (column) =>
                    typeof column.accessorFn !== "undefined" &&
                    column.getCanHide()
                )
                .map((column) => {
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) =>
                        column.toggleVisibility(!!value)
                      }>
                      {column.id}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="sm">
            <IconPlus />
            <span className="hidden lg:inline">Add Section</span>
          </Button>
        </div>
      </div>
      <TabsContent
        value="outline"
        className="relative flex flex-col gap-4 overflow-auto px-4 lg:px-6">
        <div className="overflow-x-auto overflow-hidden rounded-xl border-0 bg-gradient-to-br from-white via-slate-50/50 to-blue-50/30 dark:from-slate-950 dark:via-slate-900/50 dark:to-blue-950/30 shadow-lg">
          <DndContext
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis]}
            onDragEnd={handleDragEnd}
            sensors={sensors}
            id={sortableId}>
            <Table className="table-fixed w-full min-w-[1200px]">
              <TableHeader className="bg-gradient-to-r from-slate-100 via-blue-50 to-indigo-50 dark:from-slate-800 dark:via-blue-900/20 dark:to-indigo-900/20 sticky top-0 z-10 border-b border-slate-200/50 dark:border-slate-700/50">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow
                    key={headerGroup.id}
                    className="hover:bg-transparent">
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead
                          key={header.id}
                          colSpan={header.colSpan}
                          className="text-slate-700 dark:text-slate-300 font-semibold py-4 px-4 first:pl-6 last:pr-6 text-left"
                          style={{
                            width:
                              header.id === "drag"
                                ? "60px"
                                : header.id === "select"
                                  ? "60px"
                                  : header.id === "header"
                                    ? "200px"
                                    : header.id === "make"
                                      ? "120px"
                                      : header.id === "model"
                                        ? "160px"
                                        : header.id === "type"
                                          ? "180px"
                                          : header.id === "status"
                                            ? "240px"
                                            : header.id === "target"
                                              ? "100px"
                                              : header.id === "limit"
                                                ? "100px"
                                                : header.id === "city"
                                                  ? "160px"
                                                  : header.id === "actions"
                                                    ? "80px"
                                                    : "auto",
                          }}>
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      );
                    })}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody className="**:data-[slot=table-cell]:first:w-8">
                {table.getRowModel().rows?.length ? (
                  <SortableContext
                    items={dataIds}
                    strategy={verticalListSortingStrategy}>
                    {table.getRowModel().rows.map((row, index) => (
                      <DraggableRow key={row.id} row={row} index={index} />
                    ))}
                  </SortableContext>
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-32 text-center text-slate-500 dark:text-slate-400">
                      <div className="flex flex-col items-center gap-2">
                        <div className="text-lg">
                          No electric vehicles found
                        </div>
                        <div className="text-sm">
                          Try adjusting your filters or search criteria
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </DndContext>
        </div>
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-50 via-blue-50/30 to-indigo-50/30 dark:from-slate-800 dark:via-blue-900/10 dark:to-indigo-900/10 rounded-b-xl border-t border-slate-200/50 dark:border-slate-700/50">
          <div className="text-slate-600 dark:text-slate-400 hidden flex-1 text-sm lg:flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            {table.getFilteredSelectedRowModel().rows.length} of{" "}
            {table.getFilteredRowModel().rows.length} electric vehicles selected
          </div>
          <div className="flex w-full items-center gap-6 lg:w-fit">
            <div className="hidden items-center gap-3 lg:flex">
              <Label
                htmlFor="rows-per-page"
                className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Rows per page
              </Label>
              <Select
                value={`${table.getState().pagination.pageSize}`}
                onValueChange={(value) => {
                  table.setPageSize(Number(value));
                }}>
                <SelectTrigger
                  size="sm"
                  className="w-20 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                  id="rows-per-page">
                  <SelectValue
                    placeholder={table.getState().pagination.pageSize}
                  />
                </SelectTrigger>
                <SelectContent side="top" className="rounded-lg">
                  {[10, 20, 30, 40, 50].map((pageSize) => (
                    <SelectItem
                      key={pageSize}
                      value={`${pageSize}`}
                      className="rounded-md">
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex w-fit items-center justify-center text-sm font-medium text-slate-700 dark:text-slate-300 bg-white/50 dark:bg-slate-800/50 px-3 py-1 rounded-lg">
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </div>
            <div className="ml-auto flex items-center gap-2 lg:ml-0">
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
                onClick={() => table.setPageIndex(0)}
                disabled={!table.getCanPreviousPage()}>
                <span className="sr-only">Go to first page</span>
                <IconChevronsLeft className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="size-8 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
                size="icon"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}>
                <span className="sr-only">Go to previous page</span>
                <IconChevronLeft className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="size-8 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
                size="icon"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}>
                <span className="sr-only">Go to next page</span>
                <IconChevronRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="hidden size-8 lg:flex bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
                size="icon"
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                disabled={!table.getCanNextPage()}>
                <span className="sr-only">Go to last page</span>
                <IconChevronsRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </TabsContent>
      <TabsContent
        value="past-performance"
        className="flex flex-col px-4 lg:px-6">
        <div className="aspect-video w-full flex-1 rounded-lg border border-dashed"></div>
      </TabsContent>
      <TabsContent value="key-personnel" className="flex flex-col px-4 lg:px-6">
        <div className="aspect-video w-full flex-1 rounded-lg border border-dashed"></div>
      </TabsContent>
      <TabsContent
        value="focus-documents"
        className="flex flex-col px-4 lg:px-6">
        <div className="aspect-video w-full flex-1 rounded-lg border border-dashed"></div>
      </TabsContent>
    </Tabs>
  );
}

// Generate vehicle-specific chart data
function generateVehicleChartData(vehicle, allData) {
  // Create range comparison data showing this vehicle vs similar vehicles
  const similarVehicles = allData.filter((v) => v.make === vehicle.make);
  const rangeData = similarVehicles
    .map((v, index) => ({
      vehicle: `${v.model} ${v.modelYear}`,
      range: parseInt(v.target) || 0,
      isCurrent: v.id === vehicle.id,
      status: v.status,
    }))
    .sort((a, b) => a.range - b.range);

  // Create eligibility trend for this make
  const makeEligibility = similarVehicles.reduce((acc, v) => {
    const status =
      v.status === "Clean Alternative Fuel Vehicle Eligible"
        ? "Eligible"
        : v.status ===
            "Eligibility unknown as battery range has not been researched"
          ? "Unknown"
          : "Not Eligible";
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

  // Create range distribution for this make
  const rangeDistribution = similarVehicles.reduce((acc, v) => {
    const range = parseInt(v.target) || 0;
    let rangeGroup;
    if (range <= 100) rangeGroup = "0-100";
    else if (range <= 200) rangeGroup = "101-200";
    else if (range <= 300) rangeGroup = "201-300";
    else if (range <= 400) rangeGroup = "301-400";
    else rangeGroup = "400+";

    acc[rangeGroup] = (acc[rangeGroup] || 0) + 1;
    return acc;
  }, {});

  // Create location distribution for this make
  const locationDistribution = similarVehicles.reduce((acc, v) => {
    const location = `${v.city}, ${v.state}`;
    acc[location] = (acc[location] || 0) + 1;
    return acc;
  }, {});

  return {
    rangeData,
    makeEligibility,
    rangeDistribution,
    locationDistribution,
    vehicleRange: parseInt(vehicle.target) || 0,
    totalSimilarVehicles: similarVehicles.length,
  };
}

const chartConfig = {
  range: {
    label: "Electric Range (miles)",
    color: "hsl(var(--primary))",
  },
  eligible: {
    label: "Eligible",
    color: "hsl(142, 76%, 36%)", // Green
  },
  unknown: {
    label: "Unknown",
    color: "hsl(45, 93%, 47%)", // Yellow
  },
  notEligible: {
    label: "Not Eligible",
    color: "hsl(0, 84%, 60%)", // Red
  },
};

function TableCellViewer({ item, allData }) {
  const isMobile = useIsMobile();
  const vehicleChartData = generateVehicleChartData(item, allData);

  return (
    <Drawer direction={isMobile ? "bottom" : "right"}>
      <DrawerTrigger asChild>
        <Button variant="link" className="text-foreground w-fit px-0 text-left">
          {item.header}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="gap-1">
          <DrawerTitle>
            {item.make} {item.model}
          </DrawerTitle>
          <DrawerDescription>
            Electric Vehicle Details - VIN: {item.header}
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-4 overflow-y-auto px-4 text-sm">
          {!isMobile && (
            <>
              <ChartContainer config={chartConfig}>
                <AreaChart
                  accessibilityLayer
                  data={vehicleChartData.rangeData}
                  margin={{
                    left: 0,
                    right: 10,
                  }}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="vehicle"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) =>
                      value.length > 12 ? value.substring(0, 12) + "..." : value
                    }
                    hide
                  />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Area
                    dataKey="range"
                    type="natural"
                    fill="var(--color-range)"
                    fillOpacity={0.6}
                    stroke="var(--color-range)"
                    stackId="a"
                  />
                </AreaChart>
              </ChartContainer>
              <Separator />
              <div className="grid gap-2">
                <div className="flex gap-2 leading-none font-medium">
                  Electric Range: {item.target} miles{" "}
                  <IconTrendingUp className="size-4" />
                </div>
                <div className="text-muted-foreground">
                  Vehicle located in {item.city}, {item.state}.
                  {item.status === "Clean Alternative Fuel Vehicle Eligible"
                    ? " This vehicle is eligible for clean alternative fuel vehicle benefits."
                    : " Eligibility status unknown."}
                </div>
                <div className="text-sm text-muted-foreground">
                  This chart shows electric range comparison for {item.make}{" "}
                  vehicles ({vehicleChartData.totalSimilarVehicles} total). Your
                  vehicle ({item.model} {item.modelYear}) has a range of{" "}
                  {item.target} miles.
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">
                      CAFV Eligibility for {item.make}
                    </h4>
                    {Object.entries(vehicleChartData.makeEligibility).map(
                      ([status, count]) => (
                        <div
                          key={status}
                          className="flex justify-between text-xs">
                          <span className="text-muted-foreground">
                            {status}:
                          </span>
                          <span className="font-medium">{count} vehicles</span>
                        </div>
                      )
                    )}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Range Distribution</h4>
                    {Object.entries(vehicleChartData.rangeDistribution).map(
                      ([range, count]) => (
                        <div
                          key={range}
                          className="flex justify-between text-xs">
                          <span className="text-muted-foreground">
                            {range} miles:
                          </span>
                          <span className="font-medium">{count} vehicles</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
              <Separator />
            </>
          )}
          <form className="flex flex-col gap-4">
            <div className="flex flex-col gap-3">
              <Label htmlFor="vin">VIN</Label>
              <Input id="vin" defaultValue={item.header} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <Label htmlFor="make">Make</Label>
                <Input id="make" defaultValue={item.make} />
              </div>
              <div className="flex flex-col gap-3">
                <Label htmlFor="model">Model</Label>
                <Input id="model" defaultValue={item.model} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <Label htmlFor="type">Electric Vehicle Type</Label>
                <Select defaultValue={item.type}>
                  <SelectTrigger id="type" className="w-full">
                    <SelectValue placeholder="Select a type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Battery Electric Vehicle (BEV)">
                      Battery Electric Vehicle (BEV)
                    </SelectItem>
                    <SelectItem value="Plug-in Hybrid Electric Vehicle (PHEV)">
                      Plug-in Hybrid Electric Vehicle (PHEV)
                    </SelectItem>
                    <SelectItem value="Fuel Cell Electric Vehicle (FCEV)">
                      Fuel Cell Electric Vehicle (FCEV)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-3">
                <Label htmlFor="status">CAFV Eligibility</Label>
                <Select defaultValue={item.status}>
                  <SelectTrigger id="status" className="w-full">
                    <SelectValue placeholder="Select eligibility" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Clean Alternative Fuel Vehicle Eligible">
                      Clean Alternative Fuel Vehicle Eligible
                    </SelectItem>
                    <SelectItem value="Eligibility unknown as battery range has not been researched">
                      Eligibility unknown as battery range has not been
                      researched
                    </SelectItem>
                    <SelectItem value="Not eligible due to low battery range">
                      Not eligible due to low battery range
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <Label htmlFor="range">Electric Range (miles)</Label>
                <Input id="range" defaultValue={item.target} />
              </div>
              <div className="flex flex-col gap-3">
                <Label htmlFor="msrp">Base MSRP</Label>
                <Input id="msrp" defaultValue={item.limit} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  defaultValue={`${item.city}, ${item.state}`}
                />
              </div>
              <div className="flex flex-col gap-3">
                <Label htmlFor="year">Model Year</Label>
                <Input id="year" defaultValue={item.modelYear} />
              </div>
            </div>
          </form>
        </div>
        <DrawerFooter>
          <Button>Submit</Button>
          <DrawerClose asChild>
            <Button variant="outline">Done</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
