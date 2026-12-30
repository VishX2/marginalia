import { cacheLife } from "next/cache";
import { createClient } from "@supabase/supabase-js";

export async function getStories() {
    "use cache";
    cacheLife("hours");

    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
    const { data, error } = await supabase.from("stories").select("*").order("created_at");

    if (error) throw new Error(error.message);
    return data;
}