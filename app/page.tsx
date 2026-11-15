import SearchList from "@/components/SearchList";
import { trails } from "@/lib/trails";

export default function HomePage() {
  return (
    <div>
      <h1>Hiking trails</h1>
      <p className="meta">{trails.length} trails to explore.</p>
      <SearchList trails={trails} />
    </div>
  );
}
