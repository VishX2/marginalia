import { Calendar, Clock } from "lucide-react";

export default function Meta({ story }) {
    const date = new Date(story.created_at).toLocaleDateString("en-US", {
        month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
    });

    return (
        <p className="mt-4 flex items-center gap-2 text-sm text-ash">
            <Calendar size={14} /> {date}
            <Clock size={14} className="ml-3" /> 2 min read
        </p>
    );
}