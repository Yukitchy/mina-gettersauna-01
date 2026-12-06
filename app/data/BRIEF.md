# ゲッターザウナ 施設データ収集の手順書

担当施設ごとに、一次情報（公式サイト・公式SNS・公式の料金ページ）で確認した実データだけを集める。
**推測で埋めない。確認できない項目は null。** サウナイキタイ等のまとめサイトは「公式に無い温度だけ」の補助に使ってよいが、その場合は src に明記する。

## 出力: ~/mina-gettersauna-01/app/data/research/<id>.json（1施設1ファイル）
```json
{
 "id": "hokuo",
 "name": "サウナ北欧",
 "short": "北欧",                 // 地図ラベル用 6文字以内
 "area": "上野",                  // 最寄りの街の名前
 "addr": "東京都台東区…",
 "lat": 35.71, "lng": 139.77,     // 国土地理院 https://msearch.gsi.go.jp/address-search/AddressSearch?q=<住所> で取る
 "url": "https://…",              // 公式サイト
 "price": "平日 90分 ¥1,200 …",   // 基本料金を短く（男女で違えば併記）。不明なら null
 "hours": "24時間 / 10:00–翌9:00 など", "closed": "定休日 or 無休 or null",
 "sauna": "男性 100℃ / 女性 90℃", // 公式記載の温度。施設の書き方に合わせる
 "sauna_max": 100,                // 比較用の最高温度（数値）。不明なら null
 "water": "16℃", "water_min": 16, // 水風呂の温度テキストと最低温度（数値）
 "outdoor": "屋上の外気浴スペース" | "なし" | null,
 "loyly": "セルフロウリュ" | "オートロウリュ" | "アウフグース（時刻）" | "なし" | null,  // 複数あれば「・」で連結
 "gender": "男女" | "男性のみ" | …,
 "src": {"price":"URL","hours":"URL","sauna":"URL","water":"URL","outdoor":"URL","loyly":"URL"},
 "checked": "2026-12-06",
 "photo": "img/<id>.jpg",         // 下記
 "photo_credit": "写真: <施設名> 公式サイト",
 "photo_src": "画像の元URL",
 "news": [{"date":"2026-11-20","title":"…","url":"…"}],   // 公式のお知らせ・公式Xの最新1〜2件。取れなければ []
 "near": [ {"name":"店名","genre":"ラーメン","walk":"徒歩3分","url":"公式 or 食べログURL","note":"サ飯向きの一言（事実のみ）"} ]  // サウナから徒歩10分以内の飲食店 3件（実在・営業中を確認）
}
```

## 写真
- その施設本人の写真のみ（公式サイトの og:image か、公式ページ内のサウナ室/外観写真）。汎用画像・別施設は禁止。
- `curl -L -A "Mozilla/5.0" -o /tmp/<id>_raw <URL>` で取り、`sips -s format jpeg -Z 1200 /tmp/<id>_raw --out ~/mina-gettersauna-01/app/img/<id>.jpg` で幅1200以下JPEGに。
- 取れた画像は Read で目で見て、本当にその施設か・ロゴだけの画像でないかを確認する（ロゴだけ/文字だけならページ内の別写真を探す）。どうしても無ければ photo: null。

## 注意
- 長いsleepは使わない。1施設で15分以上詰まったら分かる範囲で書いて次へ。
- 最後に担当施設の一覧と、nullにした項目を短く報告する。commit/pushはしない（本体がやる）。
