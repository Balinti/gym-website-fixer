'use client';

interface SkeletonProps {
  className?: string;
}

export function SkeletonText({ className = '' }: SkeletonProps) {
  return <div className={`skeleton-pulse h-4 rounded ${className}`} />;
}

export function SkeletonCard({ className = '' }: SkeletonProps) {
  return (
    <div className={`gym-card p-5 ${className}`}>
      <div className="skeleton-pulse h-6 w-3/4 mb-3 rounded" />
      <div className="skeleton-pulse h-4 w-full mb-2 rounded" />
      <div className="skeleton-pulse h-4 w-2/3 mb-4 rounded" />
      <div className="flex gap-2">
        <div className="skeleton-pulse h-8 w-24 rounded-full" />
        <div className="skeleton-pulse h-8 w-20 rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonList({ count = 3, className = '' }: { count?: number; className?: string }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonAvatar({ size = 10 }: { size?: number }) {
  return (
    <div
      className="skeleton-pulse rounded-full flex-shrink-0"
      style={{ width: size * 4, height: size * 4 }}
    />
  );
}

export function SkeletonButton({ className = '' }: SkeletonProps) {
  return <div className={`skeleton-pulse h-10 w-32 rounded-lg ${className}`} />;
}

export function SkeletonFunnelCard() {
  return (
    <div className="gym-card p-5">
      <div className="flex items-start gap-3 mb-4">
        <div className="skeleton-pulse w-10 h-10 rounded-lg flex-shrink-0" />
        <div className="flex-1">
          <div className="skeleton-pulse h-5 w-3/4 mb-2 rounded" />
          <div className="skeleton-pulse h-4 w-1/2 rounded" />
        </div>
      </div>
      <div className="flex gap-4 mb-4">
        <div className="skeleton-pulse h-8 w-20 rounded" />
        <div className="skeleton-pulse h-8 w-20 rounded" />
        <div className="skeleton-pulse h-8 w-20 rounded" />
      </div>
      <div className="flex gap-2">
        <div className="skeleton-pulse h-9 flex-1 rounded-lg" />
        <div className="skeleton-pulse h-9 w-20 rounded-lg" />
      </div>
    </div>
  );
}

export function SkeletonDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="gym-card p-5">
            <div className="skeleton-pulse h-4 w-3/4 mb-3 rounded" />
            <div className="skeleton-pulse h-8 w-1/2 mb-2 rounded" />
            <div className="skeleton-pulse h-3 w-full rounded" />
          </div>
        ))}
      </div>
      <div className="gym-card p-5">
        <div className="skeleton-pulse h-6 w-1/3 mb-4 rounded" />
        <div className="skeleton-pulse h-48 w-full rounded" />
      </div>
    </div>
  );
}
