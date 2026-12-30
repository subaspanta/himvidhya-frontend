"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuthStore } from "@/features/auth/store/auth.store";
import DashboardHeader from "@/components/layout/DashboardHeader";
import BatchCard from "@/features/classes/components/BatchCard";
import { ClassSearchField } from "@/features/classes/components/ClassSearchField";
import { useClassSearch } from "@/features/classes/hooks/useClassSearch";
import EmptyBatches from "@/components/common/EmptyBatches";
import { ClassCardSkeletonGrid } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import SortMenu from "@/features/classes/components/SortMenu";
import type { ClassCard } from "@/features/classes/types";

export default function StudentDashboardPage() {
  const { user } = useAuthStore();
  const searchParams = useSearchParams();
  const showArchived = searchParams.get("status") === "archived";
  const [sortBy, setSortBy] = useState<"newest" | "name">("newest");
  const {
    search,
    setSearch,
    query,
    allClasses,
    classes,
    isLoading,
    isError,
    refetch,
  } = useClassSearch({
    // Approval happens in another session. Refresh when the student returns
    // to the tab instead of producing background traffic while it sits idle.
    staleTime: 0,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });

  const filteredBatches: ClassCard[] = useMemo(() => {
    const filtered = classes
      .filter(Boolean)
      .filter((cls: ClassCard): boolean =>
        showArchived ? cls.status === "archived" : cls.status === "active",
      );

    return filtered.sort((a: ClassCard, b: ClassCard) => {
      if (sortBy === "name") {
        return (a.name || "").localeCompare(b.name || "");
      }

      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [classes, showArchived, sortBy]);

  const hasAnyClasses = allClasses.length > 0;

  return (
    <div className="w-full text-foreground pb-8">
      <div className="w-full mx-auto">
        {user && (
          <DashboardHeader
            profile={user}
            role="student"
            activeClassCount={
              allClasses.filter((cls) => cls.status === "active").length
            }
          />
        )}

        <div className="w-full">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 ">
            <div className="flex items-center justify-start mb-4 sm:mb-0 gap-2 ">
              <h2 className="text-xl font-bold text-foreground">
                {showArchived ? "Archived Classes" : "Your Classes"}
              </h2>
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-border text-sm font-medium text-muted-foreground">
                {filteredBatches.length}
              </span>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
              <ClassSearchField value={search} onChange={setSearch} />
              <SortMenu sortBy={sortBy} setSortBy={setSortBy} />
            </div>
          </div>

          {isLoading ? (
            <ClassCardSkeletonGrid />
          ) : isError ? (
            <div className="flex flex-col items-center justify-center py-20 bg-card rounded-xl border border-dashed border-border text-center gap-4">
              <p className="text-sm text-destructive">
                Unable to load your classes.
              </p>
              <Button variant="outline" onClick={() => refetch()}>
                Retry
              </Button>
            </div>
          ) : filteredBatches.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-6 items-start">
              {filteredBatches.map((batch) => (
                <BatchCard
                  key={batch.id}
                  batch={{
                    id: batch.id,
                    name: batch.name,
                    subject: batch.subject,
                    code: batch.code,
                    studentCount: batch.studentCount,
                    lastActivity: batch.lastActivity,
                    status: batch.status,
                    createdAt: batch.createdAt,
                    owner: batch.owner,
                  }}
                />
              ))}
            </div>
          ) : (
            <EmptyBatches
              searchQuery={query}
              onClear={() => setSearch("")}
              emptyTitle={showArchived ? "No archived classes" : "No classes yet"}
              emptyDescription={
                showArchived
                  ? "Classes you archive will show up here."
                  : "Join a class with the code your teacher shared to see it here."
              }
              emptyAction={
                !showArchived && !hasAnyClasses ? (
                  <p className="text-sm text-muted-foreground">
                    Use the{" "}
                    <span className="font-semibold text-foreground">
                      Join Class
                    </span>{" "}
                    button above to get started.
                  </p>
                ) : undefined
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
