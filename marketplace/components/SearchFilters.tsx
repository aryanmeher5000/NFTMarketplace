import { Button } from "@/components/ui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { MdClear, MdSort } from "react-icons/md";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Separator } from "./ui/separator";

type Option = {
  label: string;
  value: string;
};

type Props = {
  sortOptionsType?: "listing" | "auction";
  extraFilters?: Option[];
  extraFilterQueryName?: string;
};

export function SearchFilters({ sortOptionsType = undefined, extraFilters = [], extraFilterQueryName = "" }: Props) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { push } = useRouter();

  const [filters, setFilters] = useState({
    sortBy: searchParams.get("sortBy") || "",
    order: searchParams.get("order") || "asc",
  });

  const sortOptions: Option[] = [
    { label: "Time", value: "time" },
    { label: "Price", value: "price" },
    ...(sortOptionsType === "auction" ? [{ label: "End Time", value: "endtime" }] : []),
  ];

  const orderOptions: Option[] = [
    { label: "Ascending", value: "asc" },
    { label: "Descending", value: "desc" },
  ];

  const updateURL = (newFilters: typeof filters) => {
    const params = new URLSearchParams();

    if (newFilters.sortBy) params.set("sortBy", newFilters.sortBy);
    if (newFilters.order !== "asc") params.set("order", newFilters.order);

    // Preserve extra filter if it exists
    const extraFilter = searchParams.get(extraFilterQueryName);
    if (extraFilter && extraFilterQueryName) {
      params.set(extraFilterQueryName, extraFilter);
    }

    push(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const updateFilter = (update: Partial<typeof filters>) => {
    const newFilters = { ...filters, ...update };
    setFilters(newFilters);
    updateURL(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = { sortBy: "", order: "asc" };
    setFilters(clearedFilters);

    // Only preserve extra filter, clear sort filters
    const params = new URLSearchParams();
    const extraFilter = searchParams.get(extraFilterQueryName);
    if (extraFilter && extraFilterQueryName) {
      params.set(extraFilterQueryName, extraFilter);
    }

    push(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const updateExtraFilter = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(extraFilterQueryName, value);
    push(`${pathname}?${params.toString()}`);
  };

  const selectedExtraFilter = searchParams.get(extraFilterQueryName);
  const hasActiveFilters = filters.sortBy;

  return (
    <div className="flex overflow-x-scroll gap-2 items-center customScrollbar mb-4">
      {/* Sort Dropdown */}
      {sortOptionsType && (
        <>
          {" "}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" aria-label="Sort options">
                <MdSort />
                {filters.sortBy && (
                  <span className="ml-2 hidden sm:inline">
                    {sortOptions.find((opt) => opt.value === filters.sortBy)?.label}
                    {filters.order === "asc" ? " ↑" : " ↓"}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent>
              <DropdownMenuGroup>
                <div className="px-2 py-1 text-sm font-semibold">Sort By</div>
                {sortOptions.map(({ label, value }) => (
                  <DropdownMenuItem
                    key={value}
                    className={filters.sortBy === value ? "bg-accent font-medium" : ""}
                    onClick={() => updateFilter({ sortBy: value })}
                  >
                    {label}
                    {filters.sortBy === value && <span className="ml-2">{filters.order === "asc" ? "↑" : "↓"}</span>}
                  </DropdownMenuItem>
                ))}

                {filters.sortBy && (
                  <>
                    <Separator className="my-2" />
                    <div className="px-2 py-1 text-sm font-semibold">Order</div>
                    {orderOptions.map(({ label, value }) => (
                      <DropdownMenuItem
                        key={value}
                        className={filters.order === value ? "bg-accent font-medium" : ""}
                        onClick={() => updateFilter({ order: value })}
                      >
                        {label}
                      </DropdownMenuItem>
                    ))}
                  </>
                )}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          {/* Clear Button */}
          {hasActiveFilters && (
            <Button variant="outline" aria-label="Clear filters" onClick={clearFilters} className="text-red-400">
              <MdClear />
            </Button>
          )}
        </>
      )}

      {/* Extra Filters */}
      {extraFilters.length > 0 && (
        <div className="flex gap-2 w-full customScrollbar">
          {extraFilters.map(({ label, value }) => (
            <button
              key={value}
              className={`cursor-pointer px-3 py-2 rounded-md text-sm hover:bg-option-selected min-w-fit ${
                selectedExtraFilter === value ? "bg-option-selected" : "bg-option text-muted-foreground"
              }`}
              onClick={() => updateExtraFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchFilters;
