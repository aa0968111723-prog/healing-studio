// 模擬的 tRPC 回傳資料，保證最常用的頁面可以無錯渲染
export const demoFixtures: Record<string, unknown> = {
"credits.myBalance": {
remaining: 9999,
topModel: "gemini-3-pro",
totalSpentPoints: 100,
usedPct: 1,
},
"agentPreferences.getPreferences": {
userId: "demo-user",
agentName: "示範助理",
onboardingCompletedAt: new Date().toISOString(),
},
"promptLibrary.list": [
{
id: 1,
title: "面試展示用提示詞",
content: "這是一段為了展示用途建立的提示詞。",
category: "general",
isPublic: true,
tags: ["demo"],
generationMode: "text",
updatedAt: new Date().toISOString(),
},
{
id: 2,
title: "角色設定草案",
content: "主角是一名擁有時間回溯能力的偵探...",
category: "character",
isPublic: false,
tags: [],
generationMode: "text",
updatedAt: new Date().toISOString(),
},
],
"teams.list": [
{
id: 1,
name: "個人示範工作室",
role: "owner",
memberCount: 1,
},
],
"worldbuilding.list": [
{
id: 1,
name: "賽博星環",
description: "這是一個展示用的科幻世界觀",
genre: "sci-fi",
era: "future",
charactersJson: [],
scenesJson: [],
objectsJson: [],
},
{
id: 2,
name: "魔法學院",
description: "奇幻風格測試",
genre: "fantasy",
era: "modern",
charactersJson: [],
scenesJson: [],
objectsJson: [],
},
],
"auth.me": {
id: "demo-user",
name: "面試示範帳號",
email: "demo@interview.local",
role: "user",
avatarUrl: null,
remainingGenerations: 9999,
},
// assets.myAssets 是分頁回傳 { items, nextCursor }（AssetsLibrary 用 useInfiniteQuery）
"assets.myAssets": { items: [
{
id: 1,
title: "展示用概念圖",
assetType: "image",
url: "/favicon.svg",
sourceStudio: "creative",
},
{
id: 2,
title: "測試短片",
assetType: "video",
url: "",
sourceStudio: "video",
},
], nextCursor: null },
"creativeProject.list": [
{
id: 101,
title: "星空冒險專案",
status: "active",
updatedAt: new Date().toISOString(),
},
{
id: 102,
title: "短篇視覺小說",
status: "completed",
updatedAt: new Date().toISOString(),
},
],
"notes.list": [
{
id: 1,
title: "製作會議記錄",
content: "討論第一階段的美術風格。",
noteType: "note",
status: "done",
updatedAt: new Date().toISOString(),
},
{
id: 2,
title: "第一幕腳本",
content: "主角在雨中醒來...",
noteType: "script",
status: "in_progress",
updatedAt: new Date().toISOString(),
},
],
"models.myModels": [],
"aiModels.list": [],

// 模擬生成類與操作類 Mutation 的安全回傳
"imageStudio.nanoBanana2": {
image_url: "/favicon.svg",
images: ["/favicon.svg"],
seed: 12345,
raw: { demo: true, message: "示範回放，非即時生成" },
},
"proStudio.textToMusic": {
audio_url: "",
success: true,
},
};
