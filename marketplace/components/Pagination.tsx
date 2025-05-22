"use client";

import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

const PAGE_SIZE = 12; // adjust as needed

function GridPagination({ totalActiveItems, hasNextPage }: { totalActiveItems?: string; hasNextPage?: boolean }) {
  console.log(totalActiveItems);
  const params = useSearchParams();
  const { push } = useRouter();
  const currentPage = parseInt(params.get("page") || "1");

  const total = totalActiveItems ? parseInt(totalActiveItems) : null;
  const totalPages = total ? Math.ceil(total / PAGE_SIZE) : null;

  const goToPage = (page: number) => {
    const query = new URLSearchParams(params.toString());
    query.set("page", page.toString());
    push(`?${query.toString()}`);
  };

  return (
    <Pagination>
      <PaginationContent style={{ gap: "12px" }}>
        <PaginationItem>
          <Button variant="outline" disabled={currentPage <= 1} onClick={() => goToPage(currentPage - 1)}>
            <FaArrowLeft className="mr-1" />
            Previous
          </Button>
        </PaginationItem>

        {totalPages ? (
          <>
            {currentPage > 1 && (
              <PaginationItem>
                <PaginationLink onClick={() => goToPage(currentPage - 1)}>{currentPage - 1}</PaginationLink>
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationLink isActive>{currentPage}</PaginationLink>
            </PaginationItem>
            {currentPage < totalPages && (
              <PaginationItem>
                <PaginationLink onClick={() => goToPage(currentPage + 1)}>{currentPage + 1}</PaginationLink>
              </PaginationItem>
            )}
          </>
        ) : (
          <PaginationItem>
            <PaginationLink isActive>{currentPage}</PaginationLink>
          </PaginationItem>
        )}

        <PaginationItem>
          <Button
            variant="outline"
            onClick={() => goToPage(currentPage + 1)}
            disabled={totalPages ? currentPage >= totalPages : !hasNextPage}
          >
            Next
            <FaArrowRight className="ml-1" />
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export default GridPagination;
