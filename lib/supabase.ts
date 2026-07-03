import { createClient } from "@supabase/supabase-js";

// docs/supabase-info.md에 기재된 프로젝트 자격 증명을 직접 하드코딩한다.
const SUPABASE_URL = "https://fydnedwvuqocogmqkolt.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_732J2UesAf8J6dzSrsBeCA_QLuQ-X1Z";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
