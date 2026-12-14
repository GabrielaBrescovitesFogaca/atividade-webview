import { createClient } from "@supabase/supabase-js";
import { decode } from "base64-arraybuffer";
import { EXPO_PUBLIC_SUPABASE_KEY, EXPO_PUBLIC_SUPABASE_URL } from "../../credentials";

const supabase = createClient(EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_KEY, {
    auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false
    }
})

async function fileUpload(arquivo, nome = null, bucket = 'public_images') {
    const ext = arquivo.uri.split(".").pop()?.toLowerCase() || "bin"
    const fileName = nome != null ? `${nome}.${ext}` : `${Date.now()}.${ext}`
    const contentType = "application/octet-stream"

    const { data, error } = await supabase.storage
        .from(bucket)
        .upload(fileName, decode(arquivo.base64), {
            contentType,
            upsert: true,
        })

    if (error) throw error;

    const { data: urlData } = supabase.storage
        .from(bucket)
        .getPublicUrl(data.path)
    return `${urlData.publicUrl}?t=${Date.now()}`
}

export { supabase, fileUpload }