import { observable } from "@trpc/server/observable";
import type { TRPCLink } from "@trpc/client";
import type { AppRouter } from "../../../server/routers";
import { demoFixtures } from "./fixtures";

export const demoLink: TRPCLink<AppRouter> = () => {
return ({ op }) => {
return observable((observer) => {
const { path, type } = op;

  let data: unknown = null;

  if (type === "query") {
    if (path in demoFixtures) {
      data = demoFixtures[path];
    } else {
      // 對未定查詢給予安全空值：根據名稱推斷是否要給陣列
      data = (path.includes("list") || path.includes("List") || path.includes("Assets")) ? [] : null;
    }
  } else if (type === "mutation") {
    if (path in demoFixtures) {
      data = demoFixtures[path];
    } else {
      // 對絕大部份的 mutation 回傳通用的成功狀態
      data = { ok: true, demo: true, success: true, id: 9999, message: "示範回放，非即時生成" };
    }
  }

  // 稍微模擬網路延遲，讓載入動畫有機會顯示
  setTimeout(() => {
    observer.next({ result: { data } });
    observer.complete();
  }, 150);
});


};
};
