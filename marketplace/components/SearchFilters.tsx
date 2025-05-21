import { Button } from "@/components/ui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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

const orderOptions: Option[] = [
  { label: "Ascending", value: "asc" },
  { label: "Descending", value: "desc" },
];

export function SearchFilters({ sortOptions }: { sortOptions: Option[] }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [filters, setFilters] = useState({
    sortBy: searchParams.get("sortBy") || "",
    order: searchParams.get("order") || "asc",
  });

  useEffect(() => {
    if (searchInputRef.current && searchParams.get("searchQuery"))
      searchInputRef.current.value = searchParams.get("searchQuery") || "";
  }, [searchParams]);

  const createQueryString = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null) params.delete(key);
      else params.set(key, value);
    });

    return params.toString();
  };

  const handleSort = (value: string) => {
    const newFilters = { ...filters, sortBy: value };
    setFilters(newFilters);

    router.push(`${pathname}?${createQueryString({ sortBy: value, order: filters.order })}`);
  };

  const handleOrder = (value: string) => {
    const newFilters = { ...filters, order: value };
    setFilters(newFilters);

    router.push(`${pathname}?${createQueryString({ sortBy: filters.sortBy || "price", order: value })}`);
  };

  const clearFilters = () => {
    if (searchInputRef.current) searchInputRef.current.value = "";

    setFilters({ sortBy: "", order: "asc" });
    router.push(pathname);
  };

  return (
    <div className="mb-4">
      <div className="flex items-center gap-3">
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
                  onClick={() => handleSort(value)}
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
                      onClick={() => handleOrder(value)}
                    >
                      {label}
                    </DropdownMenuItem>
                  ))}
                </>
              )}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {filters.sortBy && (
          <Button variant="outline" aria-label="Clear filters" onClick={clearFilters} className="text-red-400">
            <MdClear />
          </Button>
        )}
      </div>
    </div>
  );
}

export default SearchFilters;
