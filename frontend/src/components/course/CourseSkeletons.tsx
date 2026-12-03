import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function CourseCardSkeleton({ className = '' }: { className?: string }) {
  return (
    <Card className={`h-full flex flex-col border-0 bg-white ${className}`}>
      <CardHeader className="pb-3 min-h-[104px]">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <Skeleton className="w-12 h-12 rounded-lg" />
            <div className="flex-1 space-y-2 pt-1">
              <Skeleton className="h-4 w-16 rounded" />
              <Skeleton className="h-5 w-4/5" />
              <Skeleton className="h-5 w-3/5" />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 mt-auto">
        <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-gray-200">
          <Skeleton className="h-11 flex-1 rounded-md" />
          <Skeleton className="h-11 flex-1 rounded-md" />
        </div>
      </CardContent>
    </Card>
  );
}

export function CourseGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" aria-busy="true" aria-label="Loading courses">
      {Array.from({ length: count }).map((_, index) => (
        <CourseCardSkeleton key={index} />
      ))}
    </div>
  );
}

function StatSkeleton() {
  return (
    <Card className="bg-gradient-to-br from-white to-slate-50/60 border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-9 w-9 rounded-lg" />
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-3 w-32" />
      </CardContent>
    </Card>
  );
}

export function CourseStatsSkeleton() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      aria-busy="true"
      aria-label="Loading course summary"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <StatSkeleton key={index} />
      ))}
    </div>
  );
}

export function DashboardStatCardSkeleton() {
  return (
    <Card className="relative overflow-hidden rounded-2xl border bg-card/90 backdrop-blur shadow-sm ring-1 ring-border/60">
      <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>
        <Skeleton className="h-10 w-10 rounded-2xl" />
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-10 w-24" />
        <div className="space-y-2">
          <Skeleton className="h-10 w-full rounded-xl" />
          <Skeleton className="h-10 w-full rounded-xl" />
          <Skeleton className="h-10 w-full rounded-xl" />
        </div>
      </CardContent>
    </Card>
  );
}

export function CourseRowSkeleton() {
  return (
    <div className="p-4 rounded-lg border bg-muted/20">
      <div className="flex items-start gap-3">
        <Skeleton className="w-10 h-10 rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-16 rounded" />
            <Skeleton className="h-4 w-40" />
          </div>
          <Skeleton className="h-3 w-3/4" />
          <div className="flex gap-4">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CourseListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading enrolled courses">
      {Array.from({ length: count }).map((_, index) => (
        <CourseRowSkeleton key={index} />
      ))}
    </div>
  );
}

export function PeerRowSkeleton() {
  return (
    <div className="p-3 rounded-lg border bg-muted/20">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-44" />
          <Skeleton className="h-3 w-24" />
        </div>
        <Skeleton className="h-7 w-16 rounded-md" />
      </div>
    </div>
  );
}

export function PeerListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading suggested peers">
      {Array.from({ length: count }).map((_, index) => (
        <PeerRowSkeleton key={index} />
      ))}
    </div>
  );
}
