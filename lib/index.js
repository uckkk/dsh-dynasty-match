import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "朝代搭配";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "dynasty_match",
    description: "朝代搭配：按参数返回汉服穿搭方案。",
    parameters: {"piece":{"type":"string","description":"单品（马面裙/齐胸襦裙/褙子/圆领袍/交领袄/坦领），默认马面裙"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const piece = a.piece || "马面裙";
  const rows = {
    "马面裙": { match: "立领长袄/圆领袍/交领袄", avoid: "齐胸襦裙上衣（时代不搭）", tip: "马面裙百搭，明制上衣最正" },
    "齐胸襦裙": { match: "坦领/对襟上襦", avoid: "现代短T恤混搭（除非汉洋折衷）", tip: "齐胸需要系带牢固，防滑落" },
    "褙子": { match: "宋裤/旋裙/吊带内搭", avoid: "配马面裙（宋制配明制混搭）", tip: "褙子配宋制下装最正统" },
    "圆领袍": { match: "直裰/贴里/长裤", avoid: "配裙装（圆领袍多为男装）", tip: "圆领袍男女皆可，束发更佳" },
    "交领袄": { match: "马面裙/百褶裙", avoid: "配宋裤（上下朝混搭）", tip: "交领袄是明制基础款" },
    "坦领": { match: "齐腰襦裙/破裙", avoid: "配马面裙", tip: "坦领露锁骨，春夏首选" },
  };
  const r = rows[piece] || rows["马面裙"];
  return { output: { piece, match: r.match, avoid: r.avoid, tip: r.tip, note: "搭配原则：同朝代优先（唐配唐、宋配宋、明配明）；汉洋折衷是刻意混搭，不算错。" } };
})(args),
  }));
}

export { apply, inject, name };
