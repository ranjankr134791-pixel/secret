import { supabase } from "./supabase";
import { encryptText, decryptText } from "./crypto";


export async function updateEncryptedNote(
  noteId: string,
  title: string,
  content: string,
  key: CryptoKey
) {
  const titleEnc = await encryptText(title, key);
  const contentEnc = await encryptText(content, key);

  const { error } = await supabase
    .from("notes")
    .update({
      title_cipher: titleEnc.cipher,
      title_iv: titleEnc.iv,
      content_cipher: contentEnc.cipher,
      content_iv: contentEnc.iv,
      last_saved_at: new Date().toISOString()
    })
    .eq("id", noteId);

  if (error) throw error;
}


export async function createEncryptedNote(
  workspaceId: string,
  title: string,
  content: string,
  key: CryptoKey
) {
  const titleEnc = await encryptText(title, key);
  const contentEnc = await encryptText(content, key);

  await supabase.from("notes").insert({
    workspace_id: workspaceId,
    title_cipher: titleEnc.cipher,
    title_iv: titleEnc.iv,
    content_cipher: contentEnc.cipher,
    content_iv: contentEnc.iv
  });
}

export async function getDecryptedNotes(
  workspaceId: string,
  key: CryptoKey
) {
  const { data } = await supabase
    .from("notes")
    .select("*")
    .eq("workspace_id", workspaceId)
    .order("last_saved_at", { ascending: false });

  return Promise.all(
    (data || []).map(async (note) => ({
      id: note.id,
      title: await decryptText(note.title_cipher, note.title_iv, key),
      content: await decryptText(note.content_cipher, note.content_iv, key),
      created_at: note.created_at,
      last_saved_at: note.last_saved_at
    }))
  );
}
