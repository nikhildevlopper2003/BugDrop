import BugCard from "./BugCard";

export default function BugGrid({ bugs, currentUserId, onDelete }) {
  return (
    <section className="bg-zinc-50 py-16 dark:bg-transparent">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold">
            Reported Bugs
          </h2>
          <p className="mt-4">
            All issues currently tracked in the system
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-sm gap-6 
          md:grid-cols-2 lg:grid-cols-3 lg:max-w-full">
          {bugs.map((bug) => (
            <BugCard
              key={bug._id}
              bug={bug}
              isOwner={bug.createdBy?._id === currentUserId}
              onDelete={onDelete}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
