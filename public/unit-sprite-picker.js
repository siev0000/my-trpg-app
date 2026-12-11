/* The dialog keeps changes provisional until confirmed. */
(function () {
    "use strict";
    const sprites = window.UnitSprites;
    const el = id => document.getElementById(id);
    let saved = null, draft = null, request = 0;
    function refresh() {
        sprites.render(el("unit-sprite-preview"), saved);
        el("unit-sprite-summary").textContent = saved ? saved.sheetPath.replace(/\.webp$/, "") + " / No." + (saved.row * saved.columns + saved.column + 1) : "未設定";
    }
    function selectDraft(value) {
        draft = sprites.normalize(value);
        el("unit-sprite-confirm").disabled = !draft;
        el("unit-sprite-grid").querySelectorAll("button").forEach((button, i) => {
            const active = draft && i === draft.row * draft.columns + draft.column;
            button.setAttribute("aria-pressed", String(Boolean(active)));
        });
    }
    function drawGrid(name, columns, message = "") {
        const grid = el("unit-sprite-grid");
        grid.replaceChildren();
        grid.style.gridTemplateColumns = "repeat(" + columns + ", minmax(0, 1fr))";
        const motion = sprites.known[name]?.kind === "motion";
        el("unit-sprite-hint").textContent = message || (motion ? "モーション集：通常立ち絵（左上）を使用します。" : "表示するユニットを1つ選択してください。");
        const count = motion ? 1 : columns * 3;
        for (let i = 0; i < count; i++) {
            const value = { sheetPath: name, columns, rows: 3, column: i % columns, row: Math.floor(i / columns) };
            const button = document.createElement("button");
            button.type = "button";
            button.setAttribute("aria-label", "ユニット " + (i + 1));
            const preview = document.createElement("span");
            sprites.render(preview, value);
            preview.setAttribute("aria-hidden", "true");
            const label = document.createElement("span");
            label.textContent = motion ? "通常" : "No." + (i + 1);
            button.append(preview, label);
            button.addEventListener("click", () => selectDraft(value));
            grid.appendChild(button);
        }
        selectDraft(motion ? { sheetPath: name, columns, rows: 3, column: 0, row: 0 } : (draft?.sheetPath === name && draft.columns === columns ? draft : null));
    }
    function loadSheet(preferred = null) {
        const name = el("unit-sprite-sheet").value;
        const known = sprites.known[name];
        const current = ++request;
        el("unit-sprite-grid").replaceChildren();
        el("unit-sprite-confirm").disabled = true;
        el("unit-sprite-columns").disabled = true;
        el("unit-sprite-hint").textContent = "読み込み中...";
        const img = new Image();
        img.onload = () => {
            if (current !== request) return;
            const ratio = img.naturalWidth / img.naturalHeight;
            const inferred = Math.abs(ratio - 1) <= 0.04 ? 3 : Math.abs(ratio - 4 / 3) <= 0.05 ? 4 : null;
            const columns = known?.columns || preferred?.columns || inferred || 4;
            el("unit-sprite-columns").value = String(columns);
            el("unit-sprite-columns").disabled = Boolean(known);
            draft = preferred;
            drawGrid(name, columns, known ? "" : "分割形式を確認してからコマを選択してください（未確認素材）。");
        };
        img.onerror = () => {
            if (current !== request) return;
            el("unit-sprite-hint").textContent = "画像を読み込めませんでした。別の素材を選択してください。";
        };
        img.src = sprites.url(name);
    }
    window.UnitSpritePicker = {
        get: () => saved,
        set(value) { saved = sprites.normalize(value); refresh(); },
        initialize() {
            const dialog = el("unit-sprite-dialog"), sheet = el("unit-sprite-sheet");
            for (const name of sprites.names) {
                const option = document.createElement("option");
                option.value = name;
                option.textContent = name.replace(/\.webp$/, "");
                sheet.appendChild(option);
            }
            el("unit-sprite-open").addEventListener("click", () => {
                draft = saved;
                sheet.value = saved?.sheetPath || "ヒューマン_ユニット集.webp";
                dialog.showModal();
                loadSheet(saved);
            });
            sheet.addEventListener("change", () => loadSheet());
            el("unit-sprite-columns").addEventListener("change", () => {
                draft = null;
                drawGrid(sheet.value, Number(el("unit-sprite-columns").value), "分割形式を確認してからコマを選択してください。");
            });
            el("unit-sprite-confirm").addEventListener("click", () => {
                if (!draft) return;
                saved = draft; refresh(); dialog.close();
            });
            el("unit-sprite-cancel").addEventListener("click", () => dialog.close());
            el("unit-sprite-clear").addEventListener("click", () => {
                saved = null; refresh(); dialog.close();
            });
            dialog.addEventListener("close", () => { request++; draft = null; });
            refresh();
        }
    };
})();
