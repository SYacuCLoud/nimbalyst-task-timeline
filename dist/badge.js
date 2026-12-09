// 패널 아이콘 배지는 백엔드 ctx 에서만 패널을 열지 않고 달 수 있어요. 렌더러(dist/index.js)가 센 숫자를 이 도구로 넘겨요.
export async function activate(ctx) {
  await ctx.services.registerMcpTools([{
    name: "set_badge", description: "Task Timeline 아이콘 배지 숫자", panelOnly: true,
    inputSchema: { type: "object", properties: { value: { type: ["number", "null"] } } },
  }]);
  return {
    methods: {
      set_badge: async ({ value } = {}) => {
        const n = Number.isFinite(value) && value > 0 ? value : null;
        await ctx.services.panels.setGutterBadge("timeline", n, { tone: "default" });
        return { ok: true };
      },
    },
  };
}
export default { activate };
