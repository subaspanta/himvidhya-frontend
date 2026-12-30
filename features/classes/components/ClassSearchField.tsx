import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface ClassSearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export function ClassSearchField({ value, onChange }: ClassSearchFieldProps) {
  return (
    <div className="relative w-full sm:w-64">
      <label htmlFor="class-search" className="sr-only">
        Search classes
      </label>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <Input
        id="class-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={100}
        placeholder="Search by name or subject"
        className="h-11 pl-9"
      />
    </div>
  );
}
