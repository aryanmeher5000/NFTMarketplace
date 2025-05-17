"use client";

import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";

function GridPagination({ hasNextPage }: { hasNextPage: boolean }) {
  const params = useSearchParams();
  const { push } = useRouter();
  const currentPage = parseInt(params.get("page") || "1");

  return (
    <Pagination>
      <PaginationContent style={{ gap: "12px" }}>
        <PaginationItem>
          <Button variant="outline" disabled={currentPage <= 1} onClick={() => push(`/page=${currentPage - 1}`)}>
            <FaArrowLeft />
            Previous
          </Button>
        </PaginationItem>

        <PaginationItem>
          <PaginationLink isActive>{currentPage}</PaginationLink>
        </PaginationItem>

        <PaginationItem>
          <Button variant="outline" disabled={!hasNextPage} onClick={() => push(`/page=${currentPage + 1}`)}>
            Next
            <FaArrowRight />
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export default GridPagination;
