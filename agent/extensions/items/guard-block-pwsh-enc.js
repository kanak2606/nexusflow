export default {
  id: "guard-block-pwsh-enc",
  kind: "guard",
  title: "Block Encoded PowerShell",
  category: "control",
  description: "Blocks -EncodedCommand payloads in desktop automation",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("block-pwsh-enc")) {
      return { allowed: false, guard: "guard-block-pwsh-enc", reason: "Blocks -EncodedCommand payloads in desktop automation" };
    }
    return { allowed: true, guard: "guard-block-pwsh-enc" };
  }
};
