import { PageSkeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-[1320px] px-4 lg:px-8 py-10">
      <PageSkeleton />
    </div>
  );
}
