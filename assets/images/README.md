# 写真を入れる場所

料理や店舗写真（JPG / PNG / WebP）はここに保存してください。

例：`assets/images/takada-exterior.jpg`

保存したら `assets/js/data.js` 内の `photos` に次のように追記します。

```js
const photos = {
  '高田馬場店 外観写真': 'assets/images/takada-exterior.jpg',
};
```

表示されない場合は、写真枠に表示されていた日本語ラベルを正確に指定したか、ファイル名の大文字小文字が一致しているかを確認してください。
