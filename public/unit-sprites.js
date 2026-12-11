/* Shared by the browser and the character API. No image processing or copies. */
(function (root, factory) {
    const api = factory();
    if (typeof module === "object" && module.exports) module.exports = api;
    else root.UnitSprites = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
    "use strict";
    const names = Object.freeze([
    "アンケグ・スコーピオン_ユニット集.webp",
    "アンデッド・霊体系_ユニット一覧.webp",
    "アンデッド・霊体系_ユニット集.webp",
    "アント・ビー_ユニット集.webp",
    "ウルフマン_ユニット集.webp",
    "エイプマン_ユニット集.webp",
    "エルフ_ユニット集.webp",
    "エレファント・アルマジロ_ユニット集.webp",
    "エレメンタル_ユニット集1.webp",
    "エレメンタル_ユニット集2.webp",
    "エレメンタル_ユニット集3.webp",
    "エンジェル_ユニット集.webp",
    "エンジェル_召喚集.webp",
    "エンジェル_召喚集_bc.webp",
    "オーガ_ユニット集.webp",
    "カブトムシ・クワガタ_ユニット集.webp",
    "クロコダイル・タイガー_ユニット集.webp",
    "ゴブリン_ユニット集.webp",
    "ゴーレム_ユニット集.webp",
    "ジャイアント_ユニット集.webp",
    "スパイダー・センチピード_ユニット集.webp",
    "スラッグ・ラビット_ユニット集.webp",
    "ゾンビ・スケルトン_ユニット集1.webp",
    "ゾンビ・スケルトン_ユニット集2.webp",
    "タイガーマン_ユニット集.webp",
    "ディア・タートル_ユニット集.webp",
    "デヴィル_ユニット集.webp",
    "デヴィル_召喚集.webp",
    "トレント_ユニット集.webp",
    "トレント大_ユニット集.webp",
    "ドラゴニュート_ユニット集.webp",
    "ドラゴン成体_ユニット集.webp",
    "ドレイク_ユニット集.webp",
    "ドワーフ_ユニット集.webp",
    "ヒューマン_ユニット集.webp",
    "ファンタジー帆船_ユニット一覧.webp",
    "フライ・バタフライ_ユニット集.webp",
    "ベア・ボア_ユニット集.webp",
    "ホーク・スネーク_ユニット集.webp",
    "マンティス・グラスホッパー_ユニット集.webp",
    "ライオン・ライノセラス_ユニット集.webp",
    "ラットマン_ユニット集.webp",
    "ラビットマン_ユニット集.webp",
    "ワイバーン_ユニット集.webp",
    "ワイバーン・ドレイク_ユニット集.webp",
    "ワーム_ユニット集.webp",
    "ヴァンパイア_ユニット集.webp",
    "ヴァーミン角_ユニット集.webp",
    "妖怪_ユニット集1.webp",
    "妖怪_ユニット集2.webp",
    "悪魔_ネームド.webp",
    "植物・水系_ユニット集.webp",
    "死神.webp",
    "死神_竜化.webp",
    "狼・馬_ユニット集.webp",
    "神獣_ユニット集.webp",
    "粘体_ユニット一覧1.webp",
    "粘体_ユニット一覧2.webp",
    "粘体_ユニット一覧3.webp",
    "粘体_ユニット集1.webp",
    "粘体_ユニット集2.webp",
    "蜥蜴・蛙_ユニット集.webp",
    "魔獣_ユニット集.webp",
    "魔獣_ユニット集2.webp",
    "鴉・蝙蝠_ユニット集.webp",
    "鼠・狐_ユニット集.webp"
]);
    const known = Object.freeze({
    "ヒューマン_ユニット集.webp": {
        "columns": 4,
        "kind": "units"
    },
    "エルフ_ユニット集.webp": {
        "columns": 4,
        "kind": "units"
    },
    "ドラゴン成体_ユニット集.webp": {
        "columns": 4,
        "kind": "units"
    },
    "悪魔_ネームド.webp": {
        "columns": 3,
        "kind": "units"
    },
    "死神.webp": {
        "columns": 3,
        "kind": "motion"
    }
});
    const directory = "/images/" + encodeURIComponent("1ファイルまとめ") + "/";
    function normalize(value) {
        if (!value || typeof value !== "object" || Array.isArray(value)) return null;
        const { sheetPath, columns, rows, column, row } = value;
        if (!names.includes(sheetPath) || ![3, 4].includes(columns) || rows !== 3 ||
            !Number.isInteger(column) || !Number.isInteger(row) ||
            column < 0 || column >= columns || row < 0 || row >= rows) return null;
        const entry = known[sheetPath];
        if (entry && (entry.columns !== columns || (entry.kind === "motion" && (column !== 0 || row !== 0)))) return null;
        return { sheetPath, columns, rows, column, row };
    }
    function url(name) {
        return names.includes(name) ? directory + encodeURIComponent(name) : "";
    }
    function render(node, value) {
        const sprite = normalize(value);
        node.classList.add("unit-sprite");
        node.classList.toggle("has-sprite", Boolean(sprite));
        node.style.backgroundImage = sprite ? 'url("' + url(sprite.sheetPath) + '")' : "";
        node.style.backgroundSize = sprite ? (sprite.columns * 100) + "% " + (sprite.rows * 100) + "%" : "";
        node.style.backgroundPosition = sprite ? (sprite.column * 100 / (sprite.columns - 1)) + "% " + (sprite.row * 100 / (sprite.rows - 1)) + "%" : "";
        node.textContent = sprite ? "" : "未設定";
        return sprite;
    }
    return Object.freeze({ names, known, normalize, url, render });
});
