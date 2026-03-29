const SHOP_INFO = {
  name: "永楽食堂",
  nameEn: "EIRAKU SHOKUDO",
  address: "秋田県秋田市中通4-14-33",
  phone: "018-833-1473",
  hours: "16:30〜24:00（L.O. 23:00）",
  closedDays: "日曜日・祝日",
  priceRange: "¥4,000〜¥4,999",
  nearestStation: "JR秋田駅 徒歩約5分",
  features: [
    "秋田の地酒が豊富",
    "郷土料理（きりたんぽ鍋、だだみ刺し等）",
    "利き日本酒三種が人気",
    "食べログ居酒屋EAST百名店2025選出",
    "予約推奨（1〜2週間前）",
  ],
  menu: {
    nihonshu: ["利き日本酒三種（900円）", "秋田の地酒各種（600円〜）", "季節の限定酒"],
    kyodo: ["きりたんぽ鍋（750円）", "だだみ刺し（600円）", "いぶりがっこ", "しょっつる鍋", "ハタハタ焼き"],
    ippin: ["イワシポテトフライ（500円）", "本日のお刺身盛り合わせ", "焼き魚", "冷奴", "枝豆"],
    drinks: ["生ビール", "焼酎（芋・麦・米）", "ハイボール", "サワー各種", "梅酒", "ソフトドリンク"],
  },
};

export async function GET() {
  return Response.json({
    jsonrpc: "2.0",
    result: {
      name: "eiraku-shokudo-mcp",
      version: "1.0.0",
      description: "永楽食堂の店舗情報を提供する MCP サーバー",
      tools: [
        {
          name: "get_shop_info",
          description: "永楽食堂の基本情報（住所・電話・営業時間等）を返します",
        },
        {
          name: "get_menu",
          description: "永楽食堂のメニュー情報を返します",
        },
      ],
    },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { method, params, id } = body;

  if (method === "tools/call") {
    const toolName = params?.name;

    if (toolName === "get_shop_info") {
      const { menu: _, ...info } = SHOP_INFO;
      return Response.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(info, null, 2) }] },
      });
    }

    if (toolName === "get_menu") {
      return Response.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(SHOP_INFO.menu, null, 2) }] },
      });
    }

    return Response.json({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: "Tool not found" },
    });
  }

  if (method === "tools/list") {
    return Response.json({
      jsonrpc: "2.0",
      id,
      result: {
        tools: [
          {
            name: "get_shop_info",
            description: "永楽食堂の基本情報（住所・電話・営業時間等）を返します",
            inputSchema: { type: "object", properties: {} },
          },
          {
            name: "get_menu",
            description: "永楽食堂のメニュー情報を返します",
            inputSchema: { type: "object", properties: {} },
          },
        ],
      },
    });
  }

  return Response.json({
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: "Method not found" },
  });
}
