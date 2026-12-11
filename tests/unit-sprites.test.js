const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const sprites = require("../public/unit-sprites");
const human = {sheetPath:"ヒューマン_ユニット集.webp",columns:4,rows:3,column:3,row:2};
test("known sheets: valid 4x3 and 3x3", () => {
    assert.deepEqual(sprites.normalize(human), human);
    assert.equal(sprites.normalize({...human,columns:3,column:2}), null);
    assert.deepEqual(sprites.normalize({sheetPath:"悪魔_ネームド.webp",columns:3,rows:3,column:2,row:2}), {sheetPath:"悪魔_ネームド.webp",columns:3,rows:3,column:2,row:2});
});
test("motion sheet uses idle cell only", () => {
    const s = {sheetPath:"死神.webp",columns:3,rows:3,column:0,row:0};
    assert.deepEqual(sprites.normalize(s),s);
    assert.equal(sprites.normalize({...s,column:1}),null);
});
test("invalid values cannot escape the asset folder", () => {
    for (const bad of [null, {}, {...human, row:3}, {...human,column:-1}, {...human,column:1.2}, {...human,rows:4}, {...human,sheetPath:"../secret.webp"}, {...human,sheetPath:"weapons.webp"}]) assert.equal(sprites.normalize(bad),null);
});
test("all catalog assets exist and URL is encoded", () => {
    assert.ok(sprites.names.length > 5);
    for (const name of sprites.names) assert.ok(fs.existsSync(path.join(__dirname,"../public/images/1ファイルまとめ",name)),name);
    assert.ok(sprites.url(human.sheetPath).includes(encodeURIComponent(human.sheetPath)));
});
test("sprite rendering uses exact CSS cell position and empty fallback", () => {
    const node = {style:{},classList:{add(){},toggle(){}},textContent:""};
    sprites.render(node,human);
    assert.equal(node.style.backgroundSize,"400% 300%");
    assert.equal(node.style.backgroundPosition,"100% 100%");
    sprites.render(node,{...human,column:1,row:1});
    assert.equal(node.style.backgroundPosition,(100/3)+"% 50%");
    sprites.render(node,null);
    assert.equal(node.style.backgroundImage,"");
    assert.equal(node.textContent,"未設定");
});
