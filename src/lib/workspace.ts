import { supabase } from "./supabase";

export async function openWorkspace(rawKey: string) {
  const workspaceKey = rawKey.trim().toLowerCase().replace(/\s+/g, "-");

  let { data: workspace } = await supabase
    .from("workspaces")
    .select("*")
    .eq("workspace_key", workspaceKey)
    .maybeSingle();

  if (!workspace) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const saltBase64 = btoa(String.fromCharCode(...salt));

    const { data } = await supabase
      .from("workspaces")
      .insert({ workspace_key: workspaceKey, kdf_salt: saltBase64 })
      .select()
      .single();

    localStorage.setItem("workspace_id", data.id);
    localStorage.setItem("workspace_key", workspaceKey);
    return;
  }

  localStorage.setItem("workspace_id", workspace.id);
  localStorage.setItem("workspace_key", workspaceKey);
}
