"use client";

import { useState } from "react";
import DashboardHeader from "@/components/layout/DashboardHeader";
import EmptyBatches from "@/components/common/EmptyBatches";
import BatchCard from "@/components/ui/BatchCard";
import { useGetEnrolledClasses } from "@/features/home/hooks/useGetEnrolledClasses";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { Spinner } from "@/shared/loading/Spinner";
import type { ClassCard } from "@/features/batches/types";

export default function StudentDashboardPage() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState("");
  const {
    data: enrolledClasses = [],
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useGetEnrolledClasses();

  const filteredBatches = enrolledClasses
    .filter(Boolean)
    .filter(
      (cls: ClassCard) =>
        cls.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cls.subject?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cls.creator?.name?.toLowerCase().includes(searchQuery.toLowerCase()),
    );

  return (
    <div className="w-full text-foreground pb-8">
      <div className="w-full mx-auto">
        {user && <DashboardHeader profile={user} />}

        <div className="w-full">
          <div className="flex items-center justify-between gap-2 mb-8">
            <h2 className="text-xl font-bold text-foreground">My Batches</h2>
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-border text-sm font-medium text-muted-foreground">
              {filteredBatches.length}
            </span>
          </div>

          {isLoading ? (
            <Spinner size={24} />
          ) : isError ? (
            <div className="rounded-lg border border-border p-4 bg-card space-y-3">
              <p className="text-sm text-muted-foreground">
                Could not load your batches right now.
              </p>
              <button
                type="button"
                onClick={() => void refetch()}
                disabled={isFetching}
                className="px-3 py-1.5 rounded-md border border-border text-sm font-medium hover:bg-muted transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isFetching ? "Retrying..." : "Retry"}
              </button>
            </div>
          ) : filteredBatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xxl:grid-cols-4 gap-6 items-start">
              {filteredBatches.map((batch) => (
                <BatchCard
                  key={batch.id}
                  batch={{
                    id: batch.id,
                    name: batch.name,
                    subject: batch.subject,
                    code: batch.code,
                    studentCount: batch.studentCount,
                    maxStudents: batch.maxStudents,
                    lastActivity: batch.lastActivity,
                    unreadMessages: batch.unreadMessages,
                    attendanceRate: batch.attendanceRate,
                    nextDeadline: batch.nextDeadline,
                    status: batch.status,
                    creator: batch.creator,
                    members: batch.members,
                  }}
                />
              ))}
            </div>
          ) : (
            <EmptyBatches
              searchQuery={searchQuery}
              onClear={() => setSearchQuery("")}
            />
          )}
        </div>
      </div>
    </div>
  );
}
