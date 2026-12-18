/* 実績・領域・体制・プロフィールのデータ。build_works.py で生成（公開用の文言のみ）。
 * 事例の追加・入れ替えはこのデータを更新する。管理画面は持たない。 */
window.SLASH_WORKS = {
 "tags": [
  {
   "id": "biz",
   "label": "事業開発",
   "group": "do"
  },
  {
   "id": "mkt",
   "label": "マーケティング戦略",
   "group": "do"
  },
  {
   "id": "brand",
   "label": "ブランド",
   "group": "do"
  },
  {
   "id": "cx",
   "label": "CX・体験設計",
   "group": "do"
  },
  {
   "id": "omni",
   "label": "オムニチャネル",
   "group": "do"
  },
  {
   "id": "loyalty",
   "label": "ロイヤルティ・CRM",
   "group": "do"
  },
  {
   "id": "research",
   "label": "調査",
   "group": "do"
  },
  {
   "id": "stats",
   "label": "統計解析",
   "group": "do"
  },
  {
   "id": "pricing",
   "label": "プライシング",
   "group": "do"
  },
  {
   "id": "kpi",
   "label": "KPI・効果測定",
   "group": "do"
  },
  {
   "id": "bi",
   "label": "BI・ダッシュボード",
   "group": "do"
  },
  {
   "id": "ai",
   "label": "AI活用",
   "group": "do"
  },
  {
   "id": "geo",
   "label": "GEO・AI検索",
   "group": "do"
  },
  {
   "id": "agent",
   "label": "AIエージェント",
   "group": "do"
  },
  {
   "id": "ui",
   "label": "UI・UXデザイン",
   "group": "do"
  },
  {
   "id": "web",
   "label": "Web・アプリ",
   "group": "do"
  },
  {
   "id": "proto",
   "label": "プロトタイプ",
   "group": "do"
  },
  {
   "id": "mv",
   "label": "MV制作",
   "group": "do"
  },
  {
   "id": "video",
   "label": "映像制作",
   "group": "do"
  },
  {
   "id": "visual",
   "label": "ビジュアル",
   "group": "do"
  },
  {
   "id": "ads",
   "label": "広告運用",
   "group": "do"
  },
  {
   "id": "sns",
   "label": "SNS運用",
   "group": "do"
  },
  {
   "id": "artist",
   "label": "アーティスト",
   "group": "do"
  },
  {
   "id": "ws",
   "label": "ワークショップ",
   "group": "do"
  },
  {
   "id": "media",
   "label": "オウンドメディア",
   "group": "do"
  },
  {
   "id": "store",
   "label": "店舗・接客",
   "group": "do"
  },
  {
   "id": "pr",
   "label": "PR",
   "group": "do"
  },
  {
   "id": "f-auto",
   "label": "自動車",
   "group": "field"
  },
  {
   "id": "f-dealer",
   "label": "自動車販売",
   "group": "field"
  },
  {
   "id": "f-fin",
   "label": "金融",
   "group": "field"
  },
  {
   "id": "f-tel",
   "label": "通信",
   "group": "field"
  },
  {
   "id": "f-music",
   "label": "音楽",
   "group": "field"
  },
  {
   "id": "f-estate",
   "label": "不動産・都市",
   "group": "field"
  },
  {
   "id": "f-fashion",
   "label": "ファッション",
   "group": "field"
  },
  {
   "id": "f-mobility",
   "label": "モビリティ",
   "group": "field"
  },
  {
   "id": "f-tourism",
   "label": "観光",
   "group": "field"
  },
  {
   "id": "f-media",
   "label": "出版",
   "group": "field"
  },
  {
   "id": "f-saas",
   "label": "SaaS",
   "group": "field"
  },
  {
   "id": "f-beauty",
   "label": "化粧品",
   "group": "field"
  },
  {
   "id": "f-goods",
   "label": "消費財",
   "group": "field"
  },
  {
   "id": "f-ent",
   "label": "エンタメ",
   "group": "field"
  },
  {
   "id": "f-health",
   "label": "ヘルスケア",
   "group": "field"
  },
  {
   "id": "f-self",
   "label": "自社開発",
   "group": "field"
  }
 ],
 "projects": [
  {
   "id": "ai-visibility",
   "label": "AI検索での見え方の計測",
   "title": "AI VISIBILITY",
   "kicker": "GEO / AI SEARCH",
   "industry": "自動車",
   "year": "2026",
   "status": "協力会社として構築・運用中",
   "tags": [
    "geo",
    "ai",
    "bi",
    "kpi",
    "stats",
    "mkt",
    "f-auto"
   ],
   "subtitle": "生成AIの回答で、ブランドが言及・推奨・引用されているかを毎日測る",
   "summary": "生活者が実際にしそうな質問を、複数の生成AIとAI検索に毎日投げ、回答の中でブランドが言及・推奨・引用されたかを集計してスコアにするダッシュボード群。車種ごとの見え方、「どこで買うか」という場面での見え方、引用元のサイト、AIの回答の読み解きまで掘り下げ、AIの寄与を金額に換算するモデルも設計している。",
   "can": [
    "質問の設計と、言及・推奨・引用を点数にする指標の設計",
    "複数の生成AI・AI検索への日次計測の自動化",
    "引用元サイトの分類・集計と、競合との差の可視化",
    "購入先・販売店など目的別のボード",
    "AIの回答を一件ずつ読み解く画面",
    "AIの寄与を金額に換算するモデル"
   ],
   "process": [
    "質問の設計と、言及・推奨・引用を点数にする指標の設計",
    "複数の生成AIへの日次計測と、引用元の分類・集計の自動化",
    "スコアの推移、テーマ別のヒートマップ、質問単位の詳細を行き来できる画面の構築"
   ],
   "team": [
    "lead",
    "analyst",
    "stat",
    "eng",
    "mktc"
   ],
   "note": "協力会社として参画しているプロジェクトです。ダッシュボードの実画面を使い、社名・車名・サイト名・地名は置き換え、数値はすべて置き換えています。金額換算の図は考え方を示す模式図で、数値は架空です。",
   "tape": [
    "GEO",
    "MENTION",
    "RECOMMEND",
    "CITATION"
   ],
   "gallery": [
    {
     "src": "assets/works/ai-visibility/20-signal-overview.jpg",
     "kind": "image",
     "title": "AIでの語られ方の総合スコア",
     "caption": "車種ごとに、生成AIの回答で自社が言及・推奨・引用されたかを毎日採点し、競合との差と危険度つきのアラートを出す画面。ダッシュボードの実画面で、社名・車名・サイト名・地名は置き換え、数値はすべて置き換えています。",
     "alt": "黒い画面に、総合スコアのリング、ブランド別シェアのドーナツ、言及量の推移グラフ、危険度つきのアラート一覧",
     "focus": "50% 30%",
     "tone": "dark",
     "ratio": 0.889
    },
    {
     "src": "assets/works/ai-visibility/21-signal-citation.jpg",
     "kind": "image",
     "title": "引用元の分析",
     "caption": "AIが回答の根拠に使ったサイトを、自社公式・競合公式・販売店・メディアに分けて数え、AIの種類ごとの引用の違いまで見る画面。ダッシュボードの実画面で、社名・車名・サイト名・地名は置き換え、数値はすべて置き換えています。",
     "alt": "引用リンクの総数、引用の全体構成の帯グラフ、引用元ドメインの順位表、AIの種類ごとの表",
     "focus": "50% 30%",
     "tone": "dark",
     "ratio": 0.889
    },
    {
     "src": "assets/works/ai-visibility/24-ai-value.jpg",
     "kind": "image",
     "title": "AIの寄与を金額に換算するモデル",
     "caption": "購買ファネルの5段階ごとに、AIが関わった人数×寄与率×金額価値で円換算し、週次では露出量から推定してテレビ・デジタル・オウンドと同じ尺度で比べる設計（模式図・数値は架空）。",
     "alt": "5段階のファネルに式と係数が並び、下に媒体別の寄与を積み上げた棒グラフと応答曲線",
     "focus": "50% 30%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/ai-visibility/08-board-tour.webm",
     "kind": "video",
     "title": "ボードの動き（起動〜各画面）",
     "caption": "起動時のスコアのカウントアップから、スコア構成・競合ヒートマップ・SNS評価へ移る実画面の操作録画（デモデータ）で、社名・ドメインは置換しています。",
     "alt": "スコアのリングが伸びて数字が上がり、画面が下へ流れてヒートマップやSNSの表に切り替わる約9秒の動画",
     "focus": "50% 40%",
     "tone": "dark",
     "ratio": 0.562,
     "poster": "assets/works/ai-visibility/08-board-tour.jpg"
    },
    {
     "src": "assets/works/ai-visibility/01-score-overview.jpg",
     "kind": "image",
     "title": "AI可視性ボードの概要",
     "caption": "生成AIの回答で自社がどう扱われたかを毎日採点するダッシュボードの実画面（デモデータで描画）で、ブランド名・サイト名・競合名は置換しています。",
     "alt": "濃紺の画面に大きなGEOスコア54.8のリング、Cティアのバッジ、回答の根拠に引かれたサイト別の横棒と6つの因数タイル",
     "focus": "50% 40%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/ai-visibility/02-score-breakdown.jpg",
     "kind": "image",
     "title": "スコア構成（6因数）",
     "caption": "GEOスコアを6つの因数に分解して見せる区画の実画面（デモデータ）で、社名・サイト名は置換しています。",
     "alt": "左に6角形のレーダーチャート、右に出現率や引用率など6本の目盛り付きバー",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 0.562
    },
    {
     "src": "assets/works/ai-visibility/03-theme-heatmap.jpg",
     "kind": "image",
     "title": "テーマ別メーカー出現率",
     "caption": "テーマごとにどのメーカーがAIに想起されているかを並べたヒートマップの実画面（デモデータ）で、メーカー名は自社・競合A〜Gに置換しています。",
     "alt": "縦にテーマ7行、横に自社と競合A〜Gの列が並ぶ青系のヒートマップと首位・差分の列",
     "focus": "50% 45%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/ai-visibility/04-sns-evaluation.jpg",
     "kind": "image",
     "title": "SNS・UGC別のAI引用評価",
     "caption": "AIが根拠に引いたSNS・UGCをプラットフォーム別に評価する画面の実画面（デモデータ）で、社名と個別ドメインは置換しています。",
     "alt": "プラットフォーム別の重み・被引用数・自社シェアの黄色いバー・スコア寄与が並ぶ表と上部のKPIカード",
     "focus": "50% 40%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/ai-visibility/05-query-detail.jpg",
     "kind": "image",
     "title": "クエリ別の回答と引用URL",
     "caption": "AIに投げた質問ごとに、実際の回答文と引用されたURLを展開して確認する画面の実画面（デモデータ）で、ブランド・車種・ドメインは置換しています。",
     "alt": "質問の行を開いた明細。クエリの素性カード、AIの回答文（自社は黄・競合は赤のマーカー）、引用URLの一覧",
     "focus": "50% 45%",
     "tone": "dark",
     "ratio": 0.624
    }
   ],
   "layers": [
    {
     "type": "video",
     "name": "TOUR",
     "tag": "実画面",
     "src": "assets/works/ai-visibility/08-board-tour.webm",
     "alt": "スコアのリングが伸びて数字が上がり、画面が下へ流れてヒートマップやSNSの表に切り替わる約9秒の動画",
     "focus": "50% 40%",
     "tone": "dark",
     "title": "ボードの動き（起動〜各画面）",
     "ratio": 0.562,
     "poster": "assets/works/ai-visibility/08-board-tour.jpg"
    },
    {
     "type": "image",
     "name": "SCORE",
     "tag": "実画面",
     "src": "assets/works/ai-visibility/20-signal-overview.jpg",
     "alt": "黒い画面に、総合スコアのリング、ブランド別シェアのドーナツ、言及量の推移グラフ、危険度つきのアラート一覧",
     "focus": "50% 30%",
     "tone": "dark",
     "title": "AIでの語られ方の総合スコア",
     "ratio": 0.889
    },
    {
     "type": "image",
     "name": "CITATION",
     "tag": "実画面",
     "src": "assets/works/ai-visibility/21-signal-citation.jpg",
     "alt": "引用リンクの総数、引用の全体構成の帯グラフ、引用元ドメインの順位表、AIの種類ごとの表",
     "focus": "50% 30%",
     "tone": "dark",
     "title": "引用元の分析",
     "ratio": 0.889
    },
    {
     "type": "image",
     "name": "VALUE",
     "tag": "模式図",
     "src": "assets/works/ai-visibility/24-ai-value.jpg",
     "alt": "5段階のファネルに式と係数が並び、下に媒体別の寄与を積み上げた棒グラフと応答曲線",
     "focus": "50% 30%",
     "tone": "light",
     "title": "AIの寄与を金額に換算するモデル",
     "ratio": 0.666
    }
   ],
   "no": "01",
   "results": [],
   "links": []
  },
  {
   "id": "ai-observatory",
   "label": "AI検索での推され方の深掘り",
   "title": "AI OBSERVATORY",
   "kicker": "GEO / DEEP DIVE",
   "industry": "自動車",
   "year": "2026",
   "status": "分析の設計とダッシュボードの構築（協力会社として参画）",
   "tags": [
    "geo",
    "ai",
    "bi",
    "stats",
    "kpi",
    "research",
    "f-auto"
   ],
   "subtitle": "1つの車種が、AIの回答の中でどの問いで推され、どこで外れるのかを読み解く",
   "summary": "コンパクトカー1車種について、生活者がしそうな問いを4つのAI検索（Google AI Overviews・AI Mode・ChatGPT・Gemini）に投げ、実際の回答の中で言及・推奨・引用されたかを測った。競合との序列や評価軸ごとの勝ち負けに加え、AIが回答の裏で調べている検索語、回答の根拠になった引用元、聞き方による答えの揺らぎまで掘り下げ、公式サイトの行動データや口コミ、検索の関心と突き合わせた。打ち手を動かしたときの推奨率の見込みを、区間つきで試算できる画面も作った。",
   "can": [
    "生活者の問いの設計と、言及・推奨・引用・誤情報の指標の設計",
    "4つのAI検索の回答の判定と集計（すべての率に区間をつける）",
    "競合との序列、評価軸の勝ち負け、引用元の縄張りの可視化",
    "AIが裏で調べる検索語や、回答の組み立ての読み解き",
    "公式サイトの行動データ・口コミ・検索の関心との突き合わせ",
    "打ち手の効果を試す施策シミュレーター"
   ],
   "process": [
    "車種や場面ごとに生活者の問いを設計し、指標の定義と分母を決める",
    "4つのAI検索の回答から、車名・別名と引用元を判定して集計する",
    "競合比較・AIの読み解き・サイトや口コミとの突き合わせ・施策の試算を、行き来できる画面にまとめる"
   ],
   "team": [
    "lead",
    "analyst",
    "stat",
    "eng",
    "designer"
   ],
   "note": "協力会社として参画しているプロジェクトです。AIの回答の取得は、別の協力会社が担当しました。ダッシュボードの実画面（公開用の写し）を使い、社名・車名・サイト名は置き換え、数値はすべて置き換えています。車両の画像は、画像生成AIで作った実在しない車に差し替えています。",
   "tape": [
    "4 AI ENGINES",
    "ORBIT",
    "AI BRAIN",
    "UNIVERSE",
    "WHY"
   ],
   "gallery": [
    {
     "src": "assets/works/ai-observatory/00-stage.webm",
     "kind": "video",
     "title": "4つのAI検索の軌道",
     "caption": "車の周りを回る点のひとつひとつが、4つのAI検索の1回答。金の点が5位以内の推奨、水色の輪は、この車を想定した問いなのに挙がらなかった回答。ダッシュボードの実画面（公開用の写し）で、社名・車名・サイト名は置き換え、数値はすべて置き換えています。車両の画像は、画像生成AIで作った実在しない車です。",
     "alt": "黒い背景の中央に白いコンパクトカー。その周りを、金と水色の点が並ぶ4本の軌道がゆっくり回る動画",
     "focus": "82% 50%",
     "tone": "dark",
     "ratio": 0.417,
     "poster": "assets/works/ai-observatory/00-stage.jpg"
    },
    {
     "src": "assets/works/ai-observatory/01-orbit.webm",
     "kind": "video",
     "title": "コマンドセンター：4つのAI検索の軌道",
     "caption": "4つのAI検索の回答を、車の周りを回る点で見せる最初の画面。点のひとつひとつが1回答で、金の点が5位以内の推奨。ダッシュボードの実画面（公開用の写し）で、社名・車名・サイト名は置き換え、数値はすべて置き換えています。車両の画像は、画像生成AIで作った実在しない車です。",
     "alt": "黒い画面の中央に白いコンパクトカー。その周りを4本の軌道の点が回り、左に大きな見出しと推奨の率が並ぶ動画",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 0.562,
     "poster": "assets/works/ai-observatory/01-orbit.jpg"
    },
    {
     "src": "assets/works/ai-observatory/02-brain.jpg",
     "kind": "image",
     "title": "AIの脳",
     "caption": "回答で使われた評価軸と質問の条件（左）を、根拠に引かれたサイト（右）とつなぎ、回答を1件ずつ発火させる画面。金色のノードほど、使われたときに推奨されやすい。ダッシュボードの実画面（公開用の写し）で、社名・車名・サイト名は置き換え、数値はすべて置き換えています。",
     "alt": "左右2つの半円に分かれた脳の形の図。左に評価軸と質問の条件のノード、右に引用元サイトのノード、その間を水色の点線が走る",
     "focus": "50% 45%",
     "tone": "dark",
     "ratio": 0.704
    },
    {
     "src": "assets/works/ai-observatory/03-universe.webm",
     "kind": "video",
     "title": "回答宇宙",
     "caption": "すべての回答を、本文の言葉の近さで立体に並べた画面。首位に挙がった車ごとのまとまりと、推奨された回答が集まる場所を、回しながら見る。ダッシュボードの実画面（公開用の写し）で、社名・車名・サイト名は置き換え、数値はすべて置き換えています。",
     "alt": "黒地に無数の点が星雲のように広がってゆっくり回り、首位の車の名前のラベルと光る金の点が動く動画",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 0.562,
     "poster": "assets/works/ai-observatory/03-universe.jpg"
    },
    {
     "src": "assets/works/ai-observatory/04-graph.jpg",
     "kind": "image",
     "title": "共起概念マップ",
     "caption": "回答の中で一緒に語られる言葉を網の目でつなぎ、推奨につながる言葉と、競合に結びつく言葉を見分ける画面。ダッシュボードの実画面（公開用の写し）で、社名・車名・サイト名は置き換え、数値はすべて置き換えています。",
     "alt": "黒地に大小の円と線が網の目のように広がり、車種と文脈の言葉のラベルが並ぶ。金の線が自社の車とつながる言葉を示す",
     "focus": "50% 45%",
     "tone": "dark",
     "ratio": 0.716
    },
    {
     "src": "assets/works/ai-observatory/05-vector.jpg",
     "kind": "image",
     "title": "意味空間の自社圏マップ",
     "caption": "問いを意味の近さで地図に置き、推奨される範囲の境界を描いた画面。境界の外側にある問いが、取りこぼしの候補になる。ダッシュボードの実画面（公開用の写し）で、社名・車名・サイト名は置き換え、数値はすべて置き換えています。",
     "alt": "黒地に星のような点が散らばり、金色の実線と点線の輪郭が、推奨されやすい範囲を囲む",
     "focus": "50% 45%",
     "tone": "dark",
     "ratio": 0.71
    },
    {
     "src": "assets/works/ai-observatory/06-reasoning.jpg",
     "kind": "image",
     "title": "推論ステップの構造化マップ",
     "caption": "質問が置いた条件から、回答が重視した評価軸、そして結論までの流れを帯でつないだ画面。金色が濃い帯ほど、その流れで推奨されやすい。ダッシュボードの実画面（公開用の写し）で、社名・車名・サイト名は置き換え、数値はすべて置き換えています。",
     "alt": "左に質問の条件、中央に回答の評価軸、右に結論の箱が並び、その間を金と灰色の帯が太さを変えながら流れる図",
     "focus": "50% 45%",
     "tone": "dark",
     "ratio": 0.601
    }
   ],
   "layers": [
    {
     "type": "video",
     "name": "ORBIT",
     "tag": "実画面",
     "src": "assets/works/ai-observatory/00-stage.webm",
     "alt": "黒い背景の中央に白いコンパクトカー。その周りを、金と水色の点が並ぶ4本の軌道がゆっくり回る動画",
     "focus": "82% 50%",
     "tone": "dark",
     "title": "4つのAI検索の軌道",
     "ratio": 0.417,
     "poster": "assets/works/ai-observatory/00-stage.jpg"
    },
    {
     "type": "image",
     "name": "BRAIN",
     "tag": "実画面",
     "src": "assets/works/ai-observatory/02-brain.jpg",
     "alt": "左右2つの半円に分かれた脳の形の図。左に評価軸と質問の条件のノード、右に引用元サイトのノード、その間を水色の点線が走る",
     "focus": "50% 45%",
     "tone": "dark",
     "title": "AIの脳",
     "ratio": 0.704
    },
    {
     "type": "video",
     "name": "UNIVERSE",
     "tag": "実画面",
     "src": "assets/works/ai-observatory/03-universe.webm",
     "alt": "黒地に無数の点が星雲のように広がってゆっくり回り、首位の車の名前のラベルと光る金の点が動く動画",
     "focus": "50% 50%",
     "tone": "dark",
     "title": "回答宇宙",
     "ratio": 0.562,
     "poster": "assets/works/ai-observatory/03-universe.jpg"
    },
    {
     "type": "image",
     "name": "GRAPH",
     "tag": "実画面",
     "src": "assets/works/ai-observatory/04-graph.jpg",
     "alt": "黒地に大小の円と線が網の目のように広がり、車種と文脈の言葉のラベルが並ぶ。金の線が自社の車とつながる言葉を示す",
     "focus": "50% 45%",
     "tone": "dark",
     "title": "共起概念マップ",
     "ratio": 0.716
    }
   ],
   "no": "02",
   "results": [],
   "links": []
  },
  {
   "id": "ai-journey",
   "label": "AI時代の購買ファネルと価値換算",
   "title": "AI ERA JOURNEY",
   "kicker": "FORESIGHT / VALUATION",
   "industry": "自動車",
   "year": "2026",
   "status": "議論用の資料と試算の設計（協力会社として参画）",
   "tags": [
    "ai",
    "geo",
    "mkt",
    "kpi",
    "stats",
    "research",
    "f-auto"
   ],
   "subtitle": "クルマの買い方・売り方・支え方が、AIでどう変わるか。2026・2030・2035の3時点で描く",
   "summary": "自動車メーカーとの議論のために、生成AIが広がったあとのクルマの買い方、販売店の働き方と稼ぎ方、購入後の支え方を、2026年・2030年・2035年の3時点で描いた。公開されている調査と統計を集め、購買の6段階のどこをAIが担うか、販売店の22の業務のどれがAIへ移るかを整理し、2030年までにやることを3つにまとめた。あわせて、購買ファネルの段階ごとの粗利からAIの寄与を逆算し、金額で語るための試算を設計した。",
   "can": [
    "公開の調査と統計から、3時点の将来像を描く",
    "購買の段階ごとに、担い手の変化を整理する",
    "販売店の業務とKPIの置き換えを整理する",
    "粗利と検討ファネルから、AIの寄与を逆算する試算",
    "広告予算の振り替えと、2030年までの打ち手"
   ],
   "process": [
    "AIの進化の段階と、ほかの業界で先に起きたことの整理",
    "購買・販売店・購入後の3つの視点で、2026・2030・2035年の変化と打ち手を整理",
    "購買ファネルの段階ごとの粗利から、AIの寄与を逆算する試算の設計"
   ],
   "team": [
    "lead",
    "researchd",
    "mktc",
    "analyst",
    "stat"
   ],
   "note": "協力会社として参画しているプロジェクトです。資料の数値は公開資料にもとづきますが、ここに載せている図は考え方を示す模式図で、数値は架空です。",
   "tape": [
    "2026",
    "2030",
    "2035",
    "FUNNEL",
    "VALUE"
   ],
   "gallery": [
    {
     "src": "assets/works/ai-journey/01-journey.jpg",
     "kind": "image",
     "title": "購買の6段階を、誰が担うか",
     "caption": "気づく・調べる・見積・試乗・契約・納車の6段階を、2026年・2030年・2035年の3時点で、人と店・AI・買い手のAIのどれが担うかで塗り分けた図（模式図）",
     "alt": "6列×3行の表が、灰色・水色・青の3色で塗り分けられた図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/ai-journey/02-touchpoints.jpg",
     "kind": "image",
     "title": "接点の変化と、測るものの置き換え",
     "caption": "検討中の人が見る接点の割合の変化と、今のKPIから置き換わるKPIの対応（模式図・数値は架空）",
     "alt": "左に接点ごとの割合の推移の線グラフ、右に今のKPIと置き換わるKPIの対応表",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/ai-journey/03-dealer-tasks.jpg",
     "kind": "image",
     "title": "販売店の22の業務",
     "caption": "販売店の22の業務を、AIが主担当になる時期で3つに分け、職種ごとのAIの当てはまりやすさと並べた図（模式図・数値は架空）",
     "alt": "3列に業務の札が並ぶ図と、職種別の横棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/ai-journey/04-funnel-value.jpg",
     "kind": "image",
     "title": "粗利と検討ファネルから、AIの価値を逆算する",
     "caption": "1台の粗利を段階ごとの候補の数で割って段階の価値を出し、次の段階へ進めた価値をチャネルで按分して、AIの寄与を年間の金額にする考え方（模式図・数値は架空）",
     "alt": "段階ごとの価値の階段状の棒グラフ、チャネル別の積み上げ横棒、AIの寄与の積み上げと換算式",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "JOURNEY",
     "tag": "模式図",
     "src": "assets/works/ai-journey/01-journey.jpg",
     "alt": "6列×3行の表が、灰色・水色・青の3色で塗り分けられた図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "購買の6段階を、誰が担うか",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "TOUCHPOINT",
     "tag": "模式図",
     "src": "assets/works/ai-journey/02-touchpoints.jpg",
     "alt": "左に接点ごとの割合の推移の線グラフ、右に今のKPIと置き換わるKPIの対応表",
     "focus": "50% 40%",
     "tone": "light",
     "title": "接点の変化と、測るものの置き換え",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "DEALER",
     "tag": "模式図",
     "src": "assets/works/ai-journey/03-dealer-tasks.jpg",
     "alt": "3列に業務の札が並ぶ図と、職種別の横棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "販売店の22の業務",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "VALUE",
     "tag": "模式図",
     "src": "assets/works/ai-journey/04-funnel-value.jpg",
     "alt": "段階ごとの価値の階段状の棒グラフ、チャネル別の積み上げ横棒、AIの寄与の積み上げと換算式",
     "focus": "50% 40%",
     "tone": "light",
     "title": "粗利と検討ファネルから、AIの価値を逆算する",
     "ratio": 0.666
    }
   ],
   "no": "03",
   "results": [],
   "links": []
  },
  {
   "id": "marketing-command",
   "label": "サイト・広告・AI検索の統合ボード",
   "title": "MARKETING COMMAND",
   "kicker": "MARKETING INTELLIGENCE",
   "industry": "自動車",
   "year": "2024–2026",
   "status": "継続中（協力会社として参画）",
   "tags": [
    "bi",
    "kpi",
    "geo",
    "ai",
    "stats",
    "media",
    "mkt",
    "f-auto"
   ],
   "subtitle": "サイトの動き、車種ごとの成績、AIと検索での見え方を、ひとつの司令室にまとめる",
   "summary": "自動車メーカーの国内向け公式サイトについて、2024年から評価と改善の仕組みづくりに参画している。NPSと行動データの関係からKPIを定義し、改善の進め方を設計。2025年はメンバーが車種担当向けの販促ダッシュボードを構築し、2026年はアクセス解析、車種ごとの成績、AIと検索での見え方をひとつにまとめた統合ボードを作り、毎日更新している。",
   "can": [
    "NPSと行動データからKPIを定義する分析設計",
    "改善の進め方（PDCA）と改善トライアルの企画",
    "車種担当向けの販促ダッシュボード",
    "サイト全体の戦況と動線の可視化",
    "車種ごとの成績・検索・AIでの見え方の統合"
   ],
   "process": [
    "NPSと各種指標の関係を分析してKPIを定義し、改善の進め方を設計",
    "車種担当向けの販促ダッシュボードを構築（2025年、メンバーが担当）",
    "アクセス解析・車種・AI検索を統合したボードを構築し、毎日更新"
   ],
   "team": [
    "lead",
    "analyst",
    "stat",
    "eng",
    "mktc",
    "pm"
   ],
   "note": "協力会社として参画しているプロジェクトです。ダッシュボードの実画面を使い、社名・車名・サイト名は置き換え、数値はすべて置き換えています。",
   "tape": [
    "COMMAND",
    "FLOW",
    "GARAGE",
    "AI SEARCH"
   ],
   "gallery": [
    {
     "src": "assets/works/marketing-command/01-hq.jpg",
     "kind": "image",
     "title": "サイト全体の戦況",
     "caption": "アクセス解析の実測から総合スコアと今月のミッションの達成ペースを出し、施策の出来事と並べて見る画面。ダッシュボードの実画面で、社名・車名・サイト名・地名は置き換え、数値はすべて置き換えています。",
     "alt": "濃紺の画面に、スコアのリング、ミッションの進捗バー、主要指標のカード、推移グラフ",
     "focus": "50% 30%",
     "tone": "dark",
     "ratio": 0.562
    },
    {
     "src": "assets/works/marketing-command/02-flow.jpg",
     "kind": "image",
     "title": "動線マップ",
     "caption": "流入から車種ページ、検討ツール、販売店への連絡までの段階と、サイト内の回遊をサンキー図で見る画面。ダッシュボードの実画面で、社名・車名・サイト名・地名は置き換え、数値はすべて置き換えています。",
     "alt": "段階ごとのカードと、太さで量を表すサンキー図",
     "focus": "50% 30%",
     "tone": "dark",
     "ratio": 0.525
    },
    {
     "src": "assets/works/marketing-command/03-garage.jpg",
     "kind": "image",
     "title": "車種ガレージ",
     "caption": "車種ごとの集客力・転換力・再訪率・広告依存をカードにまとめ、ランクと推移で比べる画面。ダッシュボードの実画面で、社名・車名・サイト名・地名は置き換え、数値はすべて置き換えています。",
     "alt": "車のアイコン入りのカードが3列に並び、それぞれに指標のバーとランクのバッジ",
     "focus": "50% 30%",
     "tone": "dark",
     "ratio": 0.562
    },
    {
     "src": "assets/works/marketing-command/04-model-hq.jpg",
     "kind": "image",
     "title": "車種マーケティングの統合ボード",
     "caption": "一つの車種について、サイトの実測、AIでの露出、SNS、検索の人気を一画面に集め、次の一手を優先度順に出す画面。ダッシュボードの実画面で、社名・車名・サイト名・地名は置き換え、数値はすべて置き換えています。",
     "alt": "白い画面に、総合スコア、ミッション達成のバー、施策のタイムライン、次の一手のカード",
     "focus": "50% 30%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/marketing-command/05-model-ai.jpg",
     "kind": "image",
     "title": "AIと検索での見え方",
     "caption": "生活者の質問を毎朝複数のAIに投げ、回答の全文と根拠のURLを保存して、車種ごとの言及率の推移と、AI経由の流入を並べる画面。ダッシュボードの実画面で、社名・車名・サイト名・地名は置き換え、数値はすべて置き換えています。",
     "alt": "白い画面に、AI言及率などの指標カードと、車種ごとの言及率の折れ線、AI経由の流入の推移",
     "focus": "50% 30%",
     "tone": "light",
     "ratio": 0.562
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "HQ",
     "tag": "実画面",
     "src": "assets/works/marketing-command/01-hq.jpg",
     "alt": "濃紺の画面に、スコアのリング、ミッションの進捗バー、主要指標のカード、推移グラフ",
     "focus": "50% 30%",
     "tone": "dark",
     "title": "サイト全体の戦況",
     "ratio": 0.562
    },
    {
     "type": "image",
     "name": "FLOW",
     "tag": "実画面",
     "src": "assets/works/marketing-command/02-flow.jpg",
     "alt": "段階ごとのカードと、太さで量を表すサンキー図",
     "focus": "50% 30%",
     "tone": "dark",
     "title": "動線マップ",
     "ratio": 0.525
    },
    {
     "type": "image",
     "name": "GARAGE",
     "tag": "実画面",
     "src": "assets/works/marketing-command/03-garage.jpg",
     "alt": "車のアイコン入りのカードが3列に並び、それぞれに指標のバーとランクのバッジ",
     "focus": "50% 30%",
     "tone": "dark",
     "title": "車種ガレージ",
     "ratio": 0.562
    },
    {
     "type": "image",
     "name": "AI SEARCH",
     "tag": "実画面",
     "src": "assets/works/marketing-command/05-model-ai.jpg",
     "alt": "白い画面に、AI言及率などの指標カードと、車種ごとの言及率の折れ線、AI経由の流入の推移",
     "focus": "50% 30%",
     "tone": "light",
     "title": "AIと検索での見え方",
     "ratio": 0.562
    }
   ],
   "no": "04",
   "results": [],
   "links": []
  },
  {
   "id": "navi",
   "own": true,
   "label": "ナヴィ",
   "title": "NAVI",
   "kicker": "INTERFACE DESIGN",
   "industry": "自社開発",
   "year": "2026",
   "status": "自社で運用・開発中",
   "tags": [
    "ui",
    "visual",
    "ai",
    "agent",
    "proto",
    "f-self"
   ],
   "subtitle": "会話をその場で整理し、論点・言うこと・関連情報を出す司令室のデザインと開発",
   "summary": "打ち合わせの会話を文字起こしから受け取り、論点、決まったこと、次に言うとよいこと、関連する記録や調べものを、その場で画面に出す自社開発のシステム。情報が絶えず増える司令室を、一目で読めるように設計した。中央の「セカンドブレイン」は、入ってきた情報を論理と記憶の点として置き、新しい情報が入るたびに発火させて見せる。",
   "can": [
    "情報が絶えず増える画面の情報設計",
    "脳の形の点群で情報を描く3D表示",
    "会議の文字起こしの取り込みと論点整理",
    "論点・決定・宿題・警告を一画面に並べるUI"
   ],
   "process": [
    "会議や音声の文字起こしを取り込み、論点・決定事項・宿題を整理する仕組みの設計と実装",
    "言うこと・警告・試算・調べもの・過去の記録を一画面に並べる司令室のデザイン",
    "情報を脳の形の点群として描き、新しい情報で発火させる表示の開発"
   ],
   "team": [
    "lead",
    "designer",
    "eng"
   ],
   "note": "実際の司令室の画面と描画をそのまま使い、会話・人物・調べものを架空の台本に差し替えた公開用デモです。録音やAIへの接続は行っていません。脳の表示は情報の整理を可視化したもので、脳活動の測定値ではありません。",
   "tape": [
    "SECOND BRAIN",
    "LISTEN",
    "CONNECT",
    "NEXT ACTION"
   ],
   "links": [
    {
     "label": "司令室デモを開く",
     "href": "navi-board/"
    }
   ],
   "gallery": [
    {
     "src": "assets/works/navi/04-board-loop.webm",
     "kind": "video",
     "poster": "assets/works/navi/04-board-loop.jpg",
     "title": "司令室の動き",
     "caption": "会話が進むたびに、論点・言うこと・調べもの・脳の表示が更新されていく様子（公開用デモ。会話は架空の台本）。",
     "alt": "黒い司令室の画面で、中央の脳の点群が発火し、左右のパネルの文字が入れ替わっていく動画",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 0.562
    },
    {
     "src": "assets/works/navi/01-board.jpg",
     "kind": "image",
     "title": "司令室の全体",
     "caption": "実際の司令室の画面を、架空の打ち合わせの台本で動かしたもの。左に「言うこと」と論点ツリー、中央に脳、右に警告と記憶。",
     "alt": "黒地の司令室。左上に言うこと、中央に論点と脳の点群、右に警告・記憶・型と例のパネル",
     "focus": "50% 45%",
     "tone": "dark",
     "ratio": 0.555
    },
    {
     "src": "assets/works/navi/02-brain.jpg",
     "kind": "image",
     "title": "セカンドブレイン",
     "caption": "入ってきた情報を、論理（左・水色）と記憶（右・紫）の点として置く表示。新しい情報が入ると、その点から中心へ信号が走る。",
     "alt": "水色と紫の点で描かれた脳の形と、論点や人を示すラベル",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 0.462
    }
   ],
   "layers": [
    {
     "type": "brain",
     "name": "BRAIN",
     "tag": "実際の描画",
     "alt": "情報が点として集まる脳の形の表示"
    },
    {
     "type": "image",
     "name": "COMMAND",
     "tag": "実画面・公開用デモ",
     "src": "assets/works/navi/01-board.jpg",
     "alt": "黒地の司令室。左上に言うこと、中央に論点と脳の点群、右に警告・記憶・型と例のパネル",
     "focus": "50% 45%",
     "tone": "dark",
     "title": "司令室の全体",
     "ratio": 0.555
    },
    {
     "type": "video",
     "name": "LIVE",
     "tag": "実画面・公開用デモ",
     "src": "assets/works/navi/04-board-loop.webm",
     "alt": "黒い司令室の画面で、中央の脳の点群が発火し、左右のパネルの文字が入れ替わっていく動画",
     "focus": "50% 50%",
     "tone": "dark",
     "title": "司令室の動き",
     "ratio": 0.562,
     "poster": "assets/works/navi/04-board-loop.jpg"
    },
    {
     "type": "text",
     "name": "SYSTEM",
     "heading": "KEEP<br>THE<br>CONTEXT.",
     "items": [
      [
       "会話・会議の取り込み",
       "INPUT"
      ],
      [
       "論点と決定の整理",
       "CONTEXT"
      ],
      [
       "調べもの・過去の記録",
       "RECALL"
      ],
      [
       "言うことの提示",
       "SUPPORT"
      ]
     ],
     "last": "VOICE → SECOND BRAIN",
     "tone": "accent"
    }
   ],
   "no": "05",
   "results": []
  },
  {
   "id": "crydope",
   "own": true,
   "label": "Cry DOPE",
   "title": "CRY DOPE",
   "kicker": "ARTIST PRODUCTION",
   "industry": "音楽",
   "year": "2026",
   "status": "プロデュース・運用中",
   "tags": [
    "artist",
    "mv",
    "video",
    "sns",
    "ads",
    "visual",
    "brand",
    "f-music"
   ],
   "subtitle": "衣装、MV、SNSのショート動画、広告、配信用のビジュアルまで、ひとつの世界観で",
   "summary": "Syuri × Sonar の2人組、Cry DOPE。世界観の設計から衣装、楽曲、MV、SNSのショート動画、広告クリエイティブ、配信サービス用のビジュアルまでを一貫して手がけ、作品と聴き手の出会いを設計している。2026年10月にデビュー曲「DARK DOPAMINE」の配信を始めた。",
   "can": [
    "アーティストの世界観とブランドの設計",
    "衣装のデザイン",
    "MV（ミュージックビデオ）の企画・制作",
    "SNS用ショート動画の制作と投稿の運用",
    "広告クリエイティブの制作と、出稿の設計",
    "楽曲・歌詞の制作とアートディレクション"
   ],
   "process": [
    "アーティストの世界観と、ビジュアル・発信の方針を設計",
    "衣装、MV、ショート動画、広告、ジャケットなどを制作",
    "SNSと広告で発信し、反応を見て次の制作に返す"
   ],
   "team": [
    "lead",
    "planner",
    "visual",
    "designer",
    "sns",
    "ads"
   ],
   "note": "写真・ジャケット・動画は、公開済みの素材から抜粋しています。",
   "tape": [
    "CRY DOPE",
    "SYURI × SONAR",
    "DARK DOPAMINE",
    "COSTUME",
    "MV",
    "SNS",
    "ADS"
   ],
   "links": [
    {
     "label": "Cry DOPE OFFICIAL",
     "href": "https://crydope.github.io/"
    },
    {
     "label": "DARK DOPAMINE を聴く",
     "href": "https://linkco.re/d72DCCvF"
    }
   ],
   "gallery": [
    {
     "src": "assets/works/crydope/mv-excerpt.webm",
     "kind": "video",
     "poster": "assets/works/crydope/mv-excerpt.jpg",
     "title": "DARK DOPAMINE のMV（抜粋）",
     "caption": "夜の街のロケと、2人の近い距離の表情で組んだミュージックビデオから抜粋。",
     "alt": "夜の繁華街の交差点に立つ2人のアーティスト",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 0.562
    },
    {
     "src": "assets/works/crydope/03-sns-short-b.webm",
     "kind": "video",
     "poster": "assets/works/crydope/03-sns-short-b.jpg",
     "title": "ショート動画",
     "caption": "2人の並びと掛け合いで見せる、SNS用の縦型ショート動画。",
     "alt": "2人のアーティストが並ぶ縦型の動画",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 1.778
    },
    {
     "src": "assets/works/crydope/04-ad-a.webm",
     "kind": "video",
     "poster": "assets/works/crydope/04-ad-a.jpg",
     "title": "広告クリエイティブ A",
     "caption": "冒頭で顔に寄り、短い尺で目を止める広告用の縦型動画。",
     "alt": "夜景を背にしたアーティストの顔のアップの縦型動画",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 1.778
    },
    {
     "src": "assets/works/crydope/05-ad-b.webm",
     "kind": "video",
     "poster": "assets/works/crydope/05-ad-b.jpg",
     "title": "広告クリエイティブ B",
     "caption": "2人の動きで目を止める広告用の縦型動画。",
     "alt": "片目を手で隠す2人のアーティストの縦型動画",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 1.778
    },
    {
     "src": "assets/works/crydope/06-sns-release.webm",
     "kind": "video",
     "poster": "assets/works/crydope/06-sns-release.jpg",
     "title": "配信開始の告知",
     "caption": "配信開始を知らせるSNS用の動画。2人の顔を上下に分けて見せる。",
     "alt": "上下に分かれた2人の顔と、ジャケットの映像",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 1.778
    },
    {
     "src": "assets/crydope-jacket.jpg",
     "kind": "image",
     "title": "DARK DOPAMINE",
     "caption": "配信中の楽曲「DARK DOPAMINE」のジャケット。",
     "alt": "DARK DOPAMINEのジャケット",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 1
    },
    {
     "src": "assets/crydope-poster.jpg",
     "kind": "image",
     "title": "公開ビジュアル",
     "caption": "公開済みのアーティスト写真。",
     "alt": "夜景を背にした2人のアーティスト写真",
     "focus": "50% 40%",
     "tone": "dark",
     "ratio": 1.778
    },
    {
     "src": "assets/crydope-street.jpg",
     "kind": "image",
     "title": "街の写真",
     "caption": "公開済みのアーティスト写真。",
     "alt": "街中に立つ2人のアーティスト写真",
     "focus": "50% 40%",
     "tone": "dark",
     "ratio": 1.333
    },
    {
     "src": "assets/crydope-film.jpg",
     "kind": "image",
     "title": "フィルム写真",
     "caption": "公開済みのアーティスト写真。",
     "alt": "ノイズの多いフィルム調のアーティスト写真",
     "focus": "50% 40%",
     "tone": "dark",
     "ratio": 1.333
    }
   ],
   "layers": [
    {
     "type": "video",
     "name": "MV",
     "tag": "MV",
     "src": "assets/works/crydope/mv-excerpt.webm",
     "alt": "夜の繁華街の交差点に立つ2人のアーティスト",
     "focus": "50% 50%",
     "tone": "dark",
     "title": "DARK DOPAMINE のMV（抜粋）",
     "ratio": 0.562,
     "poster": "assets/works/crydope/mv-excerpt.jpg"
    },
    {
     "type": "video",
     "name": "SHORT",
     "tag": "SNS",
     "src": "assets/works/crydope/03-sns-short-b.webm",
     "alt": "2人のアーティストが並ぶ縦型の動画",
     "focus": "50% 50%",
     "tone": "dark",
     "title": "ショート動画",
     "ratio": 1.778,
     "poster": "assets/works/crydope/03-sns-short-b.jpg"
    },
    {
     "type": "image",
     "name": "JACKET",
     "tag": "アートワーク",
     "src": "assets/crydope-jacket.jpg",
     "alt": "DARK DOPAMINEのジャケット",
     "focus": "50% 50%",
     "tone": "dark",
     "title": "DARK DOPAMINE",
     "ratio": 1
    },
    {
     "type": "video",
     "name": "AD",
     "tag": "広告",
     "src": "assets/works/crydope/04-ad-a.webm",
     "alt": "夜景を背にしたアーティストの顔のアップの縦型動画",
     "focus": "50% 50%",
     "tone": "dark",
     "title": "広告クリエイティブ A",
     "ratio": 1.778,
     "poster": "assets/works/crydope/04-ad-a.jpg"
    }
   ],
   "no": "06",
   "results": []
  },
  {
   "id": "ad-signal",
   "label": "広告とタイアップの評価ボード",
   "title": "AD SIGNAL",
   "kicker": "PAID MEDIA / TIE-UP",
   "industry": "自動車",
   "year": "2026",
   "status": "協力会社として構築",
   "tags": [
    "bi",
    "kpi",
    "ads",
    "stats",
    "mkt",
    "f-auto"
   ],
   "subtitle": "広告費から成果まで、媒体と車種ごとに同じ物差しで見る",
   "summary": "自動車メーカーのメディアの担当者に向けて、テレビ・デジタル・検索・SNSの広告と、メディアのタイアップを同じ物差しで評価するダッシュボードを作った。127週の出稿の実績から、デジタル広告の効き方、サイトへの訪問と成果、AIの答えでの引用までをつなぎ、前の年の同じ月から大きく動いた指標と、その理由が確かめられているかを洗い出す。足りないデータは、もらえれば出せる図と一緒に示した。",
   "can": [
    "媒体・車種・週の3つの軸で広告費の流れを追う設計",
    "デジタル広告の効き方の指標（千回表示・クリック・成果1件の費用）の比較",
    "前の年の同じ月から動いた指標と、理由の有無の洗い出し",
    "タイアップを同じ露出の広告費に置き換える試算",
    "成果の増減を要因に分ける数字の木",
    "AIの答えでの引用と、AI経由の訪問の計測"
   ],
   "process": [
    "受け取った出稿・配信・アクセス解析のデータを数え直し、媒体・車種・週の軸にそろえる",
    "広告費から訪問・成果、AIでの引用までを行き来できる40あまりの画面を作る",
    "前の年の同じ月から動いた指標を洗い出し、打ち合わせの議題と、確認の依頼に落とす"
   ],
   "team": [
    "lead",
    "analyst",
    "stat",
    "eng",
    "ads"
   ],
   "note": "協力会社として参画しているプロジェクトです。ダッシュボードの実画面を使い、社名・車名・媒体名は置き換え、数値はすべて置き換えています。車の画像は形だけの絵に差し替えています。",
   "tape": [
    "127 WEEKS",
    "YoY",
    "KPI TREE",
    "TIE-UP"
   ],
   "gallery": [
    {
     "src": "assets/works/ad-signal/01-money-flow.jpg",
     "kind": "image",
     "title": "広告費の流れと成果",
     "caption": "6つの媒体から車種・案件へ流れる広告費を、期間を切り替えて追う総覧。右に全体の広告費、車種のページの訪問、広告のある車種の数を並べる。ダッシュボードの実画面で、社名・車名・媒体名と数値は置き換えています。",
     "alt": "左の媒体から右の車種へ太さの違う帯が流れる図と、右側の数字のカードと月ごとの棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/ad-signal/08-board-tour.webm",
     "kind": "video",
     "title": "ボードの動き（総覧〜各画面）",
     "caption": "広告費の流れの総覧から、車種の地図、月ごとの変化、数字の木、タイアップの換算へ移る実画面の操作録画です。社名・車名・媒体名と数値は置き換えています。",
     "alt": "媒体から車種へ広告費が流れる図が動き、車種の散布図、色の付いた表、数字の箱の画面へ切り替わる約10秒の動画",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.562,
     "poster": "assets/works/ad-signal/08-board-tour.jpg"
    },
    {
     "src": "assets/works/ad-signal/02-yoy-monthly.jpg",
     "kind": "image",
     "title": "月ごとの変化",
     "caption": "広告費・表示・訪問・成果・AIからの訪問など11の指標を、月ごとに前の年の同じ月と比べ、大きく動いたものと、理由がまだ確かめられていないものを洗い出す画面。実画面で、数値は置き換えています。",
     "alt": "指標の行と月の列の表に、増えた月は青、減った月は赤の濃淡が入り、右に最新の月の増減と小さな推移の線",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/ad-signal/03-kpi-tree.jpg",
     "kind": "image",
     "title": "数字の木",
     "caption": "販売店の検索を、訪問の数と、広告からの訪問・広告以外の訪問、広告費と訪問1件あたりの費用に分け、どこが動いたかを見る画面。実画面で、数値は置き換えています。",
     "alt": "左の販売店の検索の箱から、掛け算と足し算の記号を挟んで右へ枝分かれする数字の箱",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/ad-signal/04-tieup-value.jpg",
     "kind": "image",
     "title": "タイアップの換算",
     "caption": "記事1本の費用、ねらう質問の検索回数、AIの答えで記事が引かれる割合などを動かし、同じ露出を広告で買うといくらかを試算する画面。実画面で、数値は置き換えています。",
     "alt": "左に7本のスライダー、右に費用に対する広告換算の割合の帯と3つの数字",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/ad-signal/05-efficiency.jpg",
     "kind": "image",
     "title": "デジタル広告の効き方",
     "caption": "千回表示・クリック率・クリック1回・成果率・成果1件の費用と、媒体ごとの指標の表。実画面で、数値は置き換えています。",
     "alt": "5つの指標のカードに小さな推移の線、下に媒体ごとの費用の棒と指標の表",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.625
    }
   ],
   "layers": [
    {
     "type": "video",
     "name": "TOUR",
     "tag": "実画面",
     "src": "assets/works/ad-signal/08-board-tour.webm",
     "alt": "媒体から車種へ広告費が流れる図が動き、車種の散布図、色の付いた表、数字の箱の画面へ切り替わる約10秒の動画",
     "focus": "50% 40%",
     "tone": "light",
     "title": "ボードの動き（総覧〜各画面）",
     "ratio": 0.562,
     "poster": "assets/works/ad-signal/08-board-tour.jpg"
    },
    {
     "type": "image",
     "name": "FLOW",
     "tag": "実画面",
     "src": "assets/works/ad-signal/01-money-flow.jpg",
     "alt": "左の媒体から右の車種へ太さの違う帯が流れる図と、右側の数字のカードと月ごとの棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "広告費の流れと成果",
     "ratio": 0.625
    },
    {
     "type": "image",
     "name": "YoY",
     "tag": "実画面",
     "src": "assets/works/ad-signal/02-yoy-monthly.jpg",
     "alt": "指標の行と月の列の表に、増えた月は青、減った月は赤の濃淡が入り、右に最新の月の増減と小さな推移の線",
     "focus": "50% 40%",
     "tone": "light",
     "title": "月ごとの変化",
     "ratio": 0.625
    },
    {
     "type": "image",
     "name": "TREE",
     "tag": "実画面",
     "src": "assets/works/ad-signal/03-kpi-tree.jpg",
     "alt": "左の販売店の検索の箱から、掛け算と足し算の記号を挟んで右へ枝分かれする数字の箱",
     "focus": "50% 40%",
     "tone": "light",
     "title": "数字の木",
     "ratio": 0.625
    }
   ],
   "results": [],
   "links": [],
   "no": "07"
  },
  {
   "id": "tieup-ai",
   "label": "タイアップの効果をAIの答えで測る",
   "title": "LIFT TEST",
   "kicker": "EXPERIMENT DESIGN / GEO",
   "industry": "自動車",
   "year": "2026",
   "status": "協力会社として計測中",
   "tags": [
    "geo",
    "ai",
    "stats",
    "kpi",
    "research",
    "f-auto"
   ],
   "subtitle": "記事が出る前と後で、AIの答えにブランドが出る割合の差を測る",
   "summary": "自動車の販売に関わるサービスで、メディアのタイアップ記事が、生成AIの答えの中でブランドが挙がる割合を動かしたかを確かめる計測を設計した。記事がねらう質問と比べるための質問を分けて、掲載の前後の伸びの差を取り、掲載前のぶれの幅を超えたときだけ効果ありと判定する。判定のきまりは、外れにくさを先に計算してから決めた。",
   "can": [
    "ねらう質問と比べる質問を分けた実験の設計",
    "掲載前の2回を基準にした差の差の推定",
    "作用特性曲線とブートストラップによる判定のきまりづくり",
    "記事が引かれる・ブランドが挙がる・サイトに来るの3つの層のKPI",
    "媒体ごとのオリエンと、質問の選び方"
   ],
   "process": [
    "検索の候補から語を集め、記事がねらう質問と比べる質問を選び、掲載前に2回測って基準を作る",
    "記事の引用率、ブランドの出現率、AI経由の訪問を、3つの層のKPIとして週ごと・月ごとに追う",
    "掲載後の伸びから比べる質問の伸びを引き、掲載前のぶれを超えたかで判定する"
   ],
   "team": [
    "lead",
    "stat",
    "analyst",
    "researchd",
    "eng"
   ],
   "note": "協力会社として参画しているプロジェクトです。図は設計の考え方を示す模式図で、数値はすべて架空です。社名・媒体名・質問の文言は伏せています。",
   "tape": [
    "DiD",
    "±2σ",
    "BOOTSTRAP",
    "3 LAYERS"
   ],
   "gallery": [
    {
     "src": "assets/works/tieup-ai/01-did-design.jpg",
     "kind": "image",
     "title": "差の差で測る設計",
     "caption": "記事がねらう質問と比べる質問に分け、掲載前2回の平均を基準に、掲載後の伸びの差（差の差）を取る。掲載前のぶれ（±2σ）を超えた週だけ、上がったと判定する（模式図・数値はすべて架空）",
     "alt": "左に2つの質問の組と掲載の前後の帯、差の差の式、右に2本の推移の線と、灰色の帯を超えた点が赤くなるグラフ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/tieup-ai/02-decision-rule.jpg",
     "kind": "image",
     "title": "判定のきまりの作用特性",
     "caption": "判定の線を+4ptに置いたとき、本当の伸びごとに上がったと判定される確率を、問の数と聞く回数を変えて比べる。ばらつきは、測り直しのぶれと問の選び方のぶれをブートストラップで分けて見る（模式図・数値はすべて架空）",
     "alt": "S字の3本の曲線と判定の線、右に幅の狭い山と広い山の2つの分布",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/tieup-ai/03-kpi-layers.jpg",
     "kind": "image",
     "title": "3つの層のKPI",
     "caption": "記事が引かれる（記事の引用率）、買う場所として挙がる（ブランドの出現率）、サイトに来る・調べられる（AI経由の訪問とブランド名の検索）の3つの層で、掲載前からの動きを追う（模式図・数値はすべて架空）",
     "alt": "3段の帯に、それぞれ指標の名前、掲載の前後の推移の線、掲載前からの動きの大きな数字",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/tieup-ai/04-question-design.jpg",
     "kind": "image",
     "title": "質問の選び方",
     "caption": "検索の候補から語を集め、記事がねらう質問と、同じくらい調べられていて記事がねらわない質問を選ぶ。名前を入れた質問は比べる対象に入れない（模式図・数値はすべて架空）",
     "alt": "質問の組ごとの横棒の内訳と、右に4つの手順",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "DESIGN",
     "tag": "模式図",
     "src": "assets/works/tieup-ai/01-did-design.jpg",
     "alt": "左に2つの質問の組と掲載の前後の帯、差の差の式、右に2本の推移の線と、灰色の帯を超えた点が赤くなるグラフ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "差の差で測る設計",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "RULE",
     "tag": "模式図",
     "src": "assets/works/tieup-ai/02-decision-rule.jpg",
     "alt": "S字の3本の曲線と判定の線、右に幅の狭い山と広い山の2つの分布",
     "focus": "50% 40%",
     "tone": "light",
     "title": "判定のきまりの作用特性",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "KPI",
     "tag": "模式図",
     "src": "assets/works/tieup-ai/03-kpi-layers.jpg",
     "alt": "3段の帯に、それぞれ指標の名前、掲載の前後の推移の線、掲載前からの動きの大きな数字",
     "focus": "50% 40%",
     "tone": "light",
     "title": "3つの層のKPI",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "QUESTIONS",
     "tag": "模式図",
     "src": "assets/works/tieup-ai/04-question-design.jpg",
     "alt": "質問の組ごとの横棒の内訳と、右に4つの手順",
     "focus": "50% 40%",
     "tone": "light",
     "title": "質問の選び方",
     "ratio": 0.666
    }
   ],
   "results": [],
   "links": [],
   "no": "08"
  },
  {
   "id": "ai-film",
   "label": "AIで作る商品動画",
   "title": "AI FILM",
   "kicker": "AI VIDEO PRODUCTION",
   "industry": "自動車",
   "year": "2026",
   "status": "提案用に制作",
   "tags": [
    "ai",
    "video",
    "ads",
    "sns",
    "visual",
    "f-auto"
   ],
   "subtitle": "同じ商品を、UGC風・公式風・ストーリーの3つの型で動画にする",
   "summary": "自動車の関連商品を題材に、商品動画をAIで制作した。生活者の投稿のように見せるUGC風、ブランドの公式動画、夜の家族の場面を描くストーリーの3つの型を作り分けた。撮影を待たずに型を並べて比べられるので、どの見せ方が反応を取るかを早く確かめられる。",
   "can": [
    "商品動画の型の設計（UGC風・公式風・ストーリー）",
    "AIによる映像の生成と編集",
    "広告・SNSでの比較テストの設計"
   ],
   "process": [
    "見せたい場面と、型ごとの構成・台本を設計",
    "AIで映像を生成し、編集で仕上げる",
    "広告・SNSで型を比べるテストを設計し、反応を取る見せ方を見つける"
   ],
   "team": [
    "lead",
    "planner",
    "visual",
    "ads"
   ],
   "note": "提案用に制作した動画です。ブランド名・車名・ロゴ・価格が映るカットは除き、テロップの一部を差し替えています。人物はAIで生成したもので、実在の人物ではありません。",
   "tape": [
    "UGC",
    "BRAND",
    "STORY",
    "ONE PRODUCT / THREE FILMS"
   ],
   "gallery": [
    {
     "src": "assets/works/ai-film/01-ugc.webm",
     "kind": "video",
     "poster": "assets/works/ai-film/01-ugc.jpg",
     "title": "UGC風",
     "caption": "生活者のレビュー投稿のように見せる型。「濡れても平気？」を海辺で試す流れで、悩みから解決までを見せる。",
     "alt": "海辺で若い女性が濡れたウェットスーツとサンダルを手に話す縦型動画",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 1.778
    },
    {
     "src": "assets/works/ai-film/02-brand.webm",
     "kind": "video",
     "poster": "assets/works/ai-film/02-brand.jpg",
     "title": "公式風",
     "caption": "ブランドの公式動画の型。サーフィンの後、濡れたまま積み込める場面を短い尺で見せる。",
     "alt": "サーフボードを抱えて海辺を歩く女性と、荷室に濡れた荷物を置く場面の縦型動画",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 1.778
    },
    {
     "src": "assets/works/ai-film/03-night.webm",
     "kind": "video",
     "poster": "assets/works/ai-film/03-night.jpg",
     "title": "ストーリー",
     "caption": "家族の夜の場面で見せる型。ドアを開けたときの足元の明かりを、毎日の小さな楽しみとして描く。",
     "alt": "夜の路地を歩く親子と、笑う子どもの縦型動画",
     "focus": "50% 50%",
     "tone": "dark",
     "ratio": 1.778
    }
   ],
   "layers": [
    {
     "type": "video",
     "name": "UGC",
     "tag": "AI生成",
     "src": "assets/works/ai-film/01-ugc.webm",
     "alt": "海辺で若い女性が濡れたウェットスーツとサンダルを手に話す縦型動画",
     "focus": "50% 50%",
     "tone": "light",
     "title": "UGC風",
     "ratio": 1.778,
     "poster": "assets/works/ai-film/01-ugc.jpg"
    },
    {
     "type": "video",
     "name": "BRAND",
     "tag": "AI生成",
     "src": "assets/works/ai-film/02-brand.webm",
     "alt": "サーフボードを抱えて海辺を歩く女性と、荷室に濡れた荷物を置く場面の縦型動画",
     "focus": "50% 50%",
     "tone": "light",
     "title": "公式風",
     "ratio": 1.778,
     "poster": "assets/works/ai-film/02-brand.jpg"
    },
    {
     "type": "video",
     "name": "STORY",
     "tag": "AI生成",
     "src": "assets/works/ai-film/03-night.webm",
     "alt": "夜の路地を歩く親子と、笑う子どもの縦型動画",
     "focus": "50% 50%",
     "tone": "dark",
     "title": "ストーリー",
     "ratio": 1.778,
     "poster": "assets/works/ai-film/03-night.jpg"
    },
    {
     "type": "text",
     "name": "TYPES",
     "heading": "THREE<br>WAYS<br>TO SELL.",
     "items": [
      [
       "UGC風",
       "REVIEW"
      ],
      [
       "公式風",
       "BRAND"
      ],
      [
       "ストーリー",
       "STORY"
      ],
      [
       "配信面に合わせる",
       "FORMAT"
      ]
     ],
     "last": "ONE PRODUCT → THREE FILMS",
     "tone": "accent"
    }
   ],
   "no": "09",
   "results": [],
   "links": []
  },
  {
   "id": "data-agent",
   "label": "案件専用のデータエージェント",
   "title": "DATA AGENT",
   "kicker": "AI AGENT",
   "industry": "自動車",
   "year": "2026",
   "status": "自社で開発・運用中",
   "tags": [
    "ai",
    "agent",
    "bi",
    "kpi",
    "f-auto"
   ],
   "subtitle": "チャットで頼むと、調べに行き、根拠のリンクとグラフをつけて返す",
   "summary": "プロジェクトのチャットに常駐し、関係者からの質問に答えるAIを自社で開発・運用している。過去のやりとり、調査データや資料、アクセス解析、ダッシュボードの数値を調べ、根拠のリンク、画面のキャプチャ、グラフ入りのPDFをつけて返す。受けた質問と答えられなかった質問は毎日まとめ、次の改善に回している。",
   "can": [
    "チャットでの依頼に、調べて根拠つきで答える",
    "アクセス解析・ダッシュボードの数値の参照",
    "グラフ入りのPDFと画面キャプチャの自動作成",
    "答えられなかった質問からの毎日の改善"
   ],
   "process": [
    "答えるための資料・数値の集め方と、回答の型を設計",
    "チャットに常駐する仕組みと、PDF・キャプチャの自動作成を実装",
    "利用者の反応と、答えられなかった質問から毎日改善"
   ],
   "team": [
    "lead",
    "eng",
    "analyst"
   ],
   "note": "顧客の情報を扱うため、画面は実際のやりとりの構成を再現したもので、質問・回答・数値は架空です。社名・車名は置き換えています。",
   "tape": [
    "ASK",
    "DIG",
    "ANSWER",
    "EVIDENCE"
   ],
   "gallery": [
    {
     "src": "assets/works/data-agent/01-thread.jpg",
     "kind": "image",
     "title": "チャットでの依頼と回答",
     "caption": "社内チャットでメンションされると、アクセス解析・AIでの見え方の計測・過去の議事録を調べ、結論と根拠のリンク、グラフ入りのPDF、画面のキャプチャを返す様子の再現（会話・数値は架空）。",
     "alt": "暗い色のチャット画面に、依頼の投稿と、AIアカウントの調査中の表示、結論と箇条書き、出典のボタン、PDFと画像の添付",
     "focus": "50% 35%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/data-agent/02-flow.jpg",
     "kind": "image",
     "title": "仕組み",
     "caption": "チャットの過去のやりとり、共有ドライブの資料、アクセス解析、ダッシュボード、Webを横断し、根拠のリンク・キャプチャ・PDF・毎日のダイジェストで返す構成（模式図）。",
     "alt": "左に5つの入力、中央に黒いDATA AGENTの箱と4つの手順、右に4つの出力が矢印でつながる図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.625
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "THREAD",
     "tag": "再現",
     "src": "assets/works/data-agent/01-thread.jpg",
     "alt": "暗い色のチャット画面に、依頼の投稿と、AIアカウントの調査中の表示、結論と箇条書き、出典のボタン、PDFと画像の添付",
     "focus": "50% 35%",
     "tone": "dark",
     "title": "チャットでの依頼と回答",
     "ratio": 0.625
    },
    {
     "type": "image",
     "name": "FLOW",
     "tag": "仕組み",
     "src": "assets/works/data-agent/02-flow.jpg",
     "alt": "左に5つの入力、中央に黒いDATA AGENTの箱と4つの手順、右に4つの出力が矢印でつながる図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "仕組み",
     "ratio": 0.625
    },
    {
     "type": "text",
     "name": "SOURCES",
     "heading": "ASK.<br>DIG.<br>ANSWER.",
     "items": [
      [
       "過去のやりとり",
       "HISTORY"
      ],
      [
       "調査・資料",
       "DOCUMENTS"
      ],
      [
       "アクセス解析",
       "ANALYTICS"
      ],
      [
       "根拠つきの回答",
       "EVIDENCE"
      ]
     ],
     "last": "QUESTION → EVIDENCE",
     "tone": "accent"
    },
    {
     "type": "steps",
     "name": "LOOP",
     "heading": "EVERY<br>DAY<br>BETTER.",
     "steps": [
      [
       "受ける",
       "チャットで依頼"
      ],
      [
       "調べる",
       "資料と数値"
      ],
      [
       "返す",
       "リンクとPDF"
      ],
      [
       "直す",
       "答えられなかった質問から"
      ]
     ]
    }
   ],
   "no": "10",
   "results": [],
   "links": []
  },
  {
   "id": "clean-room",
   "label": "クリーンルームでの広告データ分析の設計",
   "title": "CLEAN ROOM",
   "kicker": "DATA CLEAN ROOM / MEASUREMENT",
   "industry": "自動車",
   "year": "2024–2026",
   "status": "分析の設計を支援（他社のチームとして参画）",
   "tags": [
    "ads",
    "kpi",
    "stats",
    "bi",
    "mkt",
    "f-auto"
   ],
   "subtitle": "顧客データと広告の接触を、個人を出さずに突き合わせて測る",
   "summary": "自動車メーカーの広告配信で、メーカーの顧客データと広告の配信・接触のログを、広告プラットフォームのデータクリーンルームの中で突き合わせて分析する仕組みづくりを支援した。個人情報の扱いと委託先のセキュリティの確認、分析の外部委託の段取りから、開放後のセグメント別の速報、分析用のクエリ集の作成まで。その後、サイトの計測の設計と、別のプラットフォームのクリーンルームとの連携の検討も担当した。",
   "can": [
    "データクリーンルームでの分析の設計",
    "個人情報の扱い・セキュリティの確認と、委託の段取り",
    "セグメント別の速報と、分析のクエリ集",
    "広告からサイト、問い合わせまでの計測の設計",
    "複数のクリーンルームの連携の検討"
   ],
   "process": [
    "個人情報の扱い、委託先のセキュリティの確認、分析の外部委託の段取り",
    "開放後のセグメント別の速報と、分析のサンプル・クエリ集の作成",
    "広告ごとのパラメータ、アクセス解析と広告の連携などの計測の設計と、別のクリーンルームとの連携の検討"
   ],
   "team": [
    "lead",
    "analyst",
    "sysd",
    "ads",
    "sec"
   ],
   "note": "他社のチームの一員として参画した案件です。社名・ツール名・データの中身は伏せています。図は仕組みと考え方を示す模式図で、数値は架空です。",
   "tape": [
    "MATCH",
    "AGGREGATE",
    "MEASURE",
    "QUERY"
   ],
   "gallery": [
    {
     "src": "assets/works/clean-room/01-matching.jpg",
     "kind": "image",
     "title": "クリーンルームでの突き合わせ",
     "caption": "メーカーの顧客データと広告の接触ログをクリーンルームの中で照合・集計し、一定の人数以上の集計結果だけを取り出す仕組みと、準備で確かめたこと（模式図）",
     "alt": "左右のデータの箱から中央のクリーンルームへ矢印が入り、下へ集計値だけが出ていく図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/clean-room/02-quick-report.jpg",
     "kind": "image",
     "title": "セグメント別の速報",
     "caption": "到達と接触回数、届いた人と届かなかった人の反応率、接触回数と反応率の関係を、セグメント別に並べた速報（模式図・数値は架空）",
     "alt": "横棒グラフ、2点を結ぶ比較の図、頭打ちになる曲線の3つのグラフ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/clean-room/03-measurement.jpg",
     "kind": "image",
     "title": "広告から問い合わせまでの計測設計",
     "caption": "広告ごとのパラメータ、サイトのイベント、広告の管理画面との連携、クリーンルームの4層をそろえた計測の設計（模式図）",
     "alt": "4層の帯の図と、命名規則の表、確認項目のリスト",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/clean-room/04-query-library.jpg",
     "kind": "image",
     "title": "分析のクエリ集",
     "caption": "よく使う問いを10の型にまとめた表と、値を入れ替えて使うクエリのひな形（模式図）",
     "alt": "10行の表と、コードのひな形",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "CLEAN ROOM",
     "tag": "模式図",
     "src": "assets/works/clean-room/01-matching.jpg",
     "alt": "左右のデータの箱から中央のクリーンルームへ矢印が入り、下へ集計値だけが出ていく図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "クリーンルームでの突き合わせ",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "REPORT",
     "tag": "模式図",
     "src": "assets/works/clean-room/02-quick-report.jpg",
     "alt": "横棒グラフ、2点を結ぶ比較の図、頭打ちになる曲線の3つのグラフ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "セグメント別の速報",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "MEASURE",
     "tag": "模式図",
     "src": "assets/works/clean-room/03-measurement.jpg",
     "alt": "4層の帯の図と、命名規則の表、確認項目のリスト",
     "focus": "50% 40%",
     "tone": "light",
     "title": "広告から問い合わせまでの計測設計",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "QUERY",
     "tag": "模式図",
     "src": "assets/works/clean-room/04-query-library.jpg",
     "alt": "10行の表と、コードのひな形",
     "focus": "50% 40%",
     "tone": "light",
     "title": "分析のクエリ集",
     "ratio": 0.666
    }
   ],
   "no": "11",
   "results": [],
   "links": []
  },
  {
   "id": "urban-inbound",
   "label": "訪日客の購買分析とBI",
   "title": "INBOUND INSIGHT",
   "kicker": "DATA INTELLIGENCE",
   "industry": "不動産・都市開発",
   "year": "2025–2026",
   "status": "進行中（チームで参画）",
   "tags": [
    "stats",
    "bi",
    "research",
    "kpi",
    "cx",
    "f-estate"
   ],
   "subtitle": "商業エリアで、訪日客の買い方を決済データから読む",
   "summary": "都市の商業エリアを対象に、カード決済の統計データと公的な統計を組み合わせ、訪日客が「どこで、いくら、何度」使っているかを分解した。事実ごとに整理した分析資料、論点の構造化、関係者が議論に使うBIダッシュボードまでを担当した。2026年は、12か月の決済データで月ごとの定点を集計し、重回帰・パネル回帰・因子分析で、売上を動かすものと店ごとの客の動きの軸を確かめた。施策の効き目は、訪日客の数と為替から予想した売上との差で測る形にした。",
   "can": [
    "カード決済データと公的統計の組み合わせ分析",
    "売上を客数×単価×回数に分解",
    "単価×定着性の4象限のセグメント設計",
    "重回帰・パネル回帰・因子分析",
    "予想した売上との差で施策の効き目を測る仕組み",
    "論点ツリーと検証計画",
    "関係者が議論に使うBIダッシュボード"
   ],
   "process": [
    "決済データの集計・分析と、売上を客数×単価×回数に分解した発見の整理",
    "単価×定着性の4象限などセグメントの設計と、論点ツリー・検証計画の作成",
    "議論のためのBIダッシュボードの設計と構築",
    "12か月の決済データで定点を集計し、統計解析で売上の要因と客の動きの軸を確かめ、施策の押し上げを幅つきで試算"
   ],
   "team": [
    "lead",
    "analyst",
    "stat",
    "researchd",
    "pm"
   ],
   "note": "プロジェクトチームの一員として、分析とBIを担当しました。BIは実画面で、エリア名・施設名・社名は置き換え、数値はすべて置き換えています。資料の実数値は「X」で伏せています。統計解析の図は手法を示す模式図で、数値は架空です。",
   "tape": [
    "WHERE",
    "HOW MUCH",
    "HOW OFTEN"
   ],
   "gallery": [
    {
     "src": "assets/works/urban-inbound/30-board-overview.jpg",
     "kind": "image",
     "title": "BIの概要と示唆",
     "caption": "決済データと公的統計、検索とAIの実測を合わせ、当月の取扱高・利用人数・客単価とKPIとの差、意思決定に効く変化をアラートで出す画面。エリア名・施設名・実数値は置き換えています。",
     "alt": "濃紺の画面に4つの指標カードと、色分けされたアラートの一覧、KPIツリー",
     "focus": "50% 30%",
     "tone": "dark",
     "ratio": 0.562
    },
    {
     "src": "assets/works/urban-inbound/40-structural-break.jpg",
     "kind": "image",
     "title": "数え方の段差の検定と、売上を動かすもの",
     "caption": "決済データの数え方が変わった日をデータに探させる構造変化の検定（F値）と、訪日客の数・為替・曜日・天気が売上をどれだけ動かすかの推定値と95%区間（模式図・数値はすべて架空）",
     "alt": "左に1つの山が立つF値の線と臨界値の破線、右に推定値と区間の横線が並ぶフォレストプロット",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/urban-inbound/41-residual-monitoring.jpg",
     "kind": "image",
     "title": "予想との差で効き目を測る",
     "caption": "訪日客の数と為替から予想した月ごとの売上と実績を並べ、予想の幅を超えた分を施策の効き目として数える（模式図・数値はすべて架空）",
     "alt": "予想の帯と実績の線、下に実績と予想の差の棒。施策を始めた後の棒が赤い",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/urban-inbound/42-factor-analysis.jpg",
     "kind": "image",
     "title": "客の動きの3つの軸",
     "caption": "店ごとの10の指標を因子分析（最尤法・プロマックス回転）にかけ、平行分析で軸の数を決める。高く買う・何度も来て回る・夜に使うの3つの軸で説明できる（模式図・数値はすべて架空）",
     "alt": "10行3列の因子負荷量のヒートマップと、固有値の折れ線と乱数データの破線",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/urban-inbound/43-uplift-range.jpg",
     "kind": "image",
     "title": "押し上げの試算と幅",
     "caption": "押し上げを、来る人の数×訪日客の割合×エリアで買う割合×1人1日の額の掛け算で置き、前提を動かしたときの幅をトルネード図で示す（模式図・数値はすべて架空）",
     "alt": "上に掛け算の式の箱、下に中央の線から左右へ伸びる4本の横棒",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/urban-inbound/31-board-cross.jpg",
     "kind": "image",
     "title": "クロス分析",
     "caption": "国・施設・顧客区分・ブランドを自由に掛け合わせ、どこを動かすかを特定する分析画面。エリア名・施設名・実数値は置き換えています。",
     "alt": "国別の取扱高の横棒グラフ、施設別の国別構成のドーナツ、顧客区分とブランドの積み上げ棒",
     "focus": "50% 30%",
     "tone": "dark",
     "ratio": 0.562
    },
    {
     "src": "assets/works/urban-inbound/18-bi-board-search.jpg",
     "kind": "image",
     "title": "BIダッシュボードの実画面（検索・ガイド露出）",
     "caption": "構築したBIダッシュボードの検索・ガイド露出セクションの実画面と街頭調査の要点を並べたページで、地区名・媒体名・調査値は置き換えています。",
     "alt": "暗い配色のダッシュボード画面に4つの指標カードと地区別の横棒グラフ、右に街頭調査の数値（伏せ字）と示唆の文章が並ぶ",
     "focus": "40% 45%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/urban-inbound/02-sales-equation.jpg",
     "kind": "image",
     "title": "売上の方程式と5つの発見",
     "caption": "売上を「来る人の数×一人が使う額×また来る回数」に分解し、発見を位置づけたHTML資料の実ページで、エリア名・実数値は伏せています。",
     "alt": "紺色の「インバウンド売上」から3つの要素へ分かれる方程式図と、各要素の下に赤い縦線付きの発見カード",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.583
    },
    {
     "src": "assets/works/urban-inbound/03-unit-price-decomposition.jpg",
     "kind": "image",
     "title": "単価差の分解（3本の柱）",
     "caption": "国別の単価差を「店の選び方」と「店内での使い方」に分けて示したHTML資料の実ページで、金額などの実数値は伏せています。",
     "alt": "3本の積み上げ棒で単価差を分解した図と、右に大きな伏字の倍率と「だから、何か」の解説",
     "focus": "45% 55%",
     "tone": "light",
     "ratio": 0.583
    },
    {
     "src": "assets/works/urban-inbound/04-shop-hub-ranking.jpg",
     "kind": "image",
     "title": "はしご買いの合流点ランキング",
     "caption": "同じカードが2店で使われた記録から回遊の合流点を集計したHTML資料の実ページで、店舗名・施設名・実数値は伏せています。",
     "alt": "店舗A〜Fの横棒ランキング（1店舗を赤で強調）と、右に伏字の併用率と打ち手の解説",
     "focus": "45% 55%",
     "tone": "light",
     "ratio": 0.583
    },
    {
     "src": "assets/works/urban-inbound/05-target-segments.jpg",
     "kind": "image",
     "title": "ターゲットS1〜S4の4象限",
     "caption": "一過性⇔定着・単価の高低で訪日客をS1〜S4に分けたHTML資料の実ページで、施設名・実数値は伏せています。",
     "alt": "上に色分けの帯グラフ、中央に赤・紺・黄・青のカードで構成した4象限マップ、右に優先順位の解説",
     "focus": "45% 55%",
     "tone": "light",
     "ratio": 0.583
    },
    {
     "src": "assets/works/urban-inbound/06-verification-plan.jpg",
     "kind": "image",
     "title": "検証計画（何を決めるために見るか）",
     "caption": "発見ごとに「決めること・使うデータ・手法・確定時期」を整理したHTML資料の実ページで、エリア名・社名は伏せています。",
     "alt": "F1〜F5と統合の6行からなる検証計画の表と、下に2つの補足ボックス",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.583
    },
    {
     "src": "assets/works/urban-inbound/07-issue-tree.jpg",
     "kind": "image",
     "title": "論点ツリー全体図",
     "caption": "議論が散らからないよう全論点を0→1→2→3の1本のツリーに固定した論点構造マップの実ページで、社名・エリア名は伏せています。",
     "alt": "左の紺の箱「誰から・どう増やすか」から論点0〜3の赤枠へ広がり、各論点の下に未決・仮置き・決着済みのラベル付きカード",
     "focus": "55% 45%",
     "tone": "light",
     "ratio": 0.576
    },
    {
     "src": "assets/works/urban-inbound/11-findings-summary.jpg",
     "kind": "image",
     "title": "6つの事実の要約表",
     "caption": "決済データから読み取った6つの事実を1行ずつに要約した分析資料の実ページで、エリア名・施設名・実数値は伏せています。",
     "alt": "6行の表。各行に事実の要約、強調した数値（伏せ字）、使ったデータ、該当ページが並ぶ",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/urban-inbound/12-fact-spend-decomposition.jpg",
     "kind": "image",
     "title": "1人あたり支出差の要因分解",
     "caption": "国別の1人あたり支出差を「行く店の違い」と「同じ店での支払額」に分解した分析ページの実物で、金額と比率は伏せ字にしています。",
     "alt": "左に2か国の1人あたり額とその差を2つの原因に分ける図、右に要点・集計方法・打ち手のカードが並ぶページ",
     "focus": "30% 50%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/urban-inbound/13-fact-facility-heatmap.jpg",
     "kind": "image",
     "title": "国×施設の売上構成ヒートマップ",
     "caption": "国ごとに使う施設が違うことを示したヒートマップの実ページで、施設名は記号に置き換え、セルの数値は伏せています。",
     "alt": "縦に施設A〜J、横に8か国を並べ、売上構成の濃淡を赤系の色で塗り分けた表と、右側の要点カード",
     "focus": "30% 55%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/urban-inbound/14-target-map.jpg",
     "kind": "image",
     "title": "ターゲットの現在地マップ",
     "caption": "「使う額」×「暮らし度」の2軸で国別の現在地を置き、当初の4区分を更新した統合ページの実物で、金額・比率と軸目盛りは伏せています。",
     "alt": "左に2軸の4象限マップと国名ラベル、右に当初4区分と更新内容の表、ぼかした当初仮説の縮小画像が並ぶ",
     "focus": "35% 50%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/urban-inbound/15-kgi-tree.jpg",
     "kind": "image",
     "title": "売上KGIの分解ツリー",
     "caption": "売上目標を客数と客単価に分解し、各ドライバーの検証手段まで対応づけたKGIツリーの実ページで、目標値・実績値は伏せています。",
     "alt": "左の赤い売上KGIから客数と客単価の濃紺の箱へ枝分かれし、右に5つの検証項目とデータ種別のタグが並ぶツリー図",
     "focus": "45% 50%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/urban-inbound/16-segment-quadrant.jpg",
     "kind": "image",
     "title": "単価×定着性の4象限（追加データでの更新）",
     "caption": "単価と定着性の4象限ごとに、追加の決済データで新たに見えたことを書き足した分析ページの実物で、金額・件数・構成比は伏せています。",
     "alt": "上部に通貨別構成の帯グラフ、中央に4色の象限カード（S1〜S4）、左右に各象限への問いと示唆の囲みが並ぶページ",
     "focus": "50% 55%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/urban-inbound/17-funnel-kpi.jpg",
     "kind": "image",
     "title": "6段階ファネルとKPI設計",
     "caption": "認知から継続までの6段階ファネルに中間KPIを対応させ、現状の基準値と申し送り事項を整理した設計ページの実物で、基準値は伏せています。",
     "alt": "上段に認知・検索・来街・購買回遊・購買額・継続の6つの箱が矢印でつながり、下段にKPIごとの段階・基準値・申し送りの表",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.562
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "BI",
     "tag": "実画面",
     "src": "assets/works/urban-inbound/30-board-overview.jpg",
     "alt": "濃紺の画面に4つの指標カードと、色分けされたアラートの一覧、KPIツリー",
     "focus": "50% 30%",
     "tone": "dark",
     "title": "BIの概要と示唆",
     "ratio": 0.562
    },
    {
     "type": "image",
     "name": "CROSS",
     "tag": "実画面",
     "src": "assets/works/urban-inbound/31-board-cross.jpg",
     "alt": "国別の取扱高の横棒グラフ、施設別の国別構成のドーナツ、顧客区分とブランドの積み上げ棒",
     "focus": "50% 30%",
     "tone": "dark",
     "title": "クロス分析",
     "ratio": 0.562
    },
    {
     "type": "image",
     "name": "FACT",
     "tag": "分析資料",
     "src": "assets/works/urban-inbound/12-fact-spend-decomposition.jpg",
     "alt": "左に2か国の1人あたり額とその差を2つの原因に分ける図、右に要点・集計方法・打ち手のカードが並ぶページ",
     "focus": "30% 50%",
     "tone": "light",
     "title": "1人あたり支出差の要因分解",
     "ratio": 0.563
    },
    {
     "type": "image",
     "name": "SEGMENT",
     "tag": "分析資料",
     "src": "assets/works/urban-inbound/16-segment-quadrant.jpg",
     "alt": "上部に通貨別構成の帯グラフ、中央に4色の象限カード（S1〜S4）、左右に各象限への問いと示唆の囲みが並ぶページ",
     "focus": "50% 55%",
     "tone": "light",
     "title": "単価×定着性の4象限（追加データでの更新）",
     "ratio": 0.562
    }
   ],
   "no": "12",
   "results": [],
   "links": []
  },
  {
   "id": "wallet-ads",
   "label": "電子決済アプリの広告事業の成長戦略",
   "title": "WALLET ADS",
   "kicker": "AD BUSINESS STRATEGY",
   "industry": "金融（海外の電子決済）",
   "year": "2025",
   "status": "構想の段階を担当（チームで参画）",
   "tags": [
    "biz",
    "mkt",
    "ads",
    "kpi",
    "research",
    "f-fin"
   ],
   "subtitle": "決済の手数料以外に、広告という収益の柱をつくる",
   "summary": "東南アジアの電子決済アプリについて、利用者の基盤を生かした広告事業の成長戦略を描いた。現地の広告主・代理店の状況の調査とヒアリング、利用者数から営業利益までの試算モデル、データ基盤と配信の仕組みの事業者選定（RFI）、必要な体制、加盟店や広告主に向けた新しいサービスの検討までを、約2か月の構想の段階で進めた。",
   "can": [
    "広告事業を段階的に広げる成長のシナリオ",
    "利用者数から営業利益までの試算モデル",
    "配信の仕組みを自社で持つかの判断材料（損益分岐）",
    "データ基盤・配信の仕組みの事業者選定（RFI・比較表）",
    "体制と、加盟店・広告主に向けた新しいサービスの検討"
   ],
   "process": [
    "現地の広告主・代理店の状況の調査とヒアリング、広告の戦略の素案",
    "収益の試算モデルと4年のロードマップ、データ基盤と配信の仕組みのRFIと比較表",
    "必要な体制の整理と、加盟店・広告主に向けた新しいサービスの検討"
   ],
   "team": [
    "lead",
    "pm",
    "mktc",
    "dxc",
    "sysd",
    "analyst"
   ],
   "note": "コンサルティング会社のチームの一員として参画し、進行の管理と、戦略・試算・事業者選定を担当しました。社名・国名・サービス名は伏せています。図は考え方を示す模式図で、数値は架空です。",
   "tape": [
    "USERS",
    "IMPRESSIONS",
    "CPM",
    "BUILD OR BUY",
    "ROADMAP"
   ],
   "gallery": [
    {
     "src": "assets/works/wallet-ads/01-scope.jpg",
     "kind": "image",
     "title": "広告事業の3段階",
     "caption": "媒体社・代理店・プラットフォーマーの3つの目線で、自社の枠の価値を上げることから、他社の枠の販売、加盟店とデータの事業へ広げる順番を示した図（模式図）",
     "alt": "3段の階段状の箱に、各段階の目線・取り組み・売る相手・測るものが並ぶ図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/wallet-ads/02-driver-tree.jpg",
     "kind": "image",
     "title": "営業利益までの分解と感度",
     "caption": "利用者・起動・表示・消化率・単価から営業利益までを分解した試算モデルの構造と、要素を20%動かしたときの利益の変化（模式図・数値は架空）",
     "alt": "左に営業利益から売上と原価へ枝分かれするツリー、右に要素ごとの感度の横棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/wallet-ads/03-build-or-buy.jpg",
     "kind": "image",
     "title": "配信の仕組みを自社で持つかの判断",
     "caption": "外部の配信事業者を使う場合と自社で持つ場合の利益を月間の表示回数で比べた損益分岐と、広告費100の行き先（模式図・数値は架空）",
     "alt": "2本の直線が交わる損益分岐のグラフと、広告費が手数料で減っていく積み上げの棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/wallet-ads/04-roadmap.jpg",
     "kind": "image",
     "title": "4年のロードマップと判断の場面",
     "caption": "基盤・配信・広告の販売・加盟店・新しい収益の4年の取り組みと判断の場面、収益の内訳の推移（模式図・数値は架空）",
     "alt": "年ごとの取り組みを並べた工程表と判断の場面のひし形、収益の内訳の積み上げ棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "SCOPE",
     "tag": "模式図",
     "src": "assets/works/wallet-ads/01-scope.jpg",
     "alt": "3段の階段状の箱に、各段階の目線・取り組み・売る相手・測るものが並ぶ図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "広告事業の3段階",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "MODEL",
     "tag": "模式図",
     "src": "assets/works/wallet-ads/02-driver-tree.jpg",
     "alt": "左に営業利益から売上と原価へ枝分かれするツリー、右に要素ごとの感度の横棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "営業利益までの分解と感度",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "BUILD",
     "tag": "模式図",
     "src": "assets/works/wallet-ads/03-build-or-buy.jpg",
     "alt": "2本の直線が交わる損益分岐のグラフと、広告費が手数料で減っていく積み上げの棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "配信の仕組みを自社で持つかの判断",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "ROADMAP",
     "tag": "模式図",
     "src": "assets/works/wallet-ads/04-roadmap.jpg",
     "alt": "年ごとの取り組みを並べた工程表と判断の場面のひし形、収益の内訳の積み上げ棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "4年のロードマップと判断の場面",
     "ratio": 0.666
    }
   ],
   "no": "13",
   "results": [],
   "links": []
  },
  {
   "id": "omni-cx",
   "label": "オムニチャネル変革と店舗スタッフ投稿の検証",
   "title": "OMNICHANNEL CX",
   "kicker": "RETAIL / OMNICHANNEL",
   "industry": "ファッション",
   "year": "2024–2025",
   "status": "提案と、第1段階の検証に参画",
   "tags": [
    "omni",
    "cx",
    "kpi",
    "stats",
    "bi",
    "store",
    "loyalty",
    "f-fashion"
   ],
   "subtitle": "どの売り場でも買える仕組みへ。店舗スタッフの投稿から始める3段階の変革",
   "summary": "ファッションブランドに向けて、オムニチャネル変革の進め方を提案した。店舗・EC・在庫・会員をつなぐあるべき顧客体験を定義し、店舗スタッフのコーディネート投稿の導入から始めて、検証、業務と評価制度の変革へと進む3段階のロードマップ、KPIの構造、体制を設計。第1段階では、投稿の効果を測る検証の設計とKPI、商品別の有意差の分析、簡易BIの要件定義を担当した。",
   "can": [
    "あるべき顧客体験（CX）の定義",
    "3段階のロードマップと体制の設計",
    "KPIの構造と、スタッフ別の評価への反映",
    "投稿の効果を測る検証の設計（A/Bテスト）",
    "商品別の有意差と、必要な日数の分析",
    "簡易BIの要件定義"
   ],
   "results": [
    "投稿が積み上がった商品ほど、購入率が高く出る傾向を確かめた"
   ],
   "process": [
    "あるべき顧客体験と、KPIの構造を設計",
    "投稿の導入から検証、業務・評価制度の変革へ進む3段階のロードマップと体制を作成",
    "第1段階で、A/Bテストの設計、商品別の有意差の分析、簡易BIの要件定義を担当"
   ],
   "team": [
    "lead",
    "pm",
    "trainer",
    "analyst",
    "stat",
    "sysd"
   ],
   "note": "複数の会社のチームで提案し、第1段階の検証にはチームの一員として参画しました。ブランド名・社名・サービス名は伏せ、提案資料は図の部分だけを掲載しています。数値は掲載していません。",
   "tape": [
    "ANY STORE",
    "ANY CHANNEL",
    "STAFF",
    "KPI"
   ],
   "gallery": [
    {
     "src": "assets/works/omni-cx/03-strategy.jpg",
     "kind": "image",
     "title": "どの売り場でも買える仕組み",
     "caption": "販売チャネルと在庫チャネルを増やし、取り寄せ・引当・物流の統合で「どこの売り場でもどこの商品も買える」状態をつくる仮説。提案資料の実ページで、社名・ブランド名・ツール名・個人名は伏せています。",
     "alt": "店舗とECの販売チャネル、在庫チャネル、倉庫の関係を線でつないだ図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/omni-cx/06-cx.jpg",
     "kind": "image",
     "title": "あるべき顧客体験の定義",
     "caption": "ロイヤルティ、サステナビリティ、情報提供、商品選び、配送の5つの観点で、オフライン・オムニチャネル・オンラインの体験を定義した例。提案資料の実ページで、社名・ブランド名・ツール名・個人名は伏せています。",
     "alt": "5行×3列の表に、体験の強化案が色分けされた枠で並ぶ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/omni-cx/04-system.jpg",
     "kind": "image",
     "title": "会員・売上・物流・接客の連携",
     "caption": "POSと倉庫管理を連携し、どのチャネルの履歴も一元的に見られる構成の理想形。提案資料の実ページで、社名・ブランド名・ツール名・個人名は伏せています。",
     "alt": "顧客管理・販売チャネル・販売システム・倉庫管理の4層を矢印でつないだ構成図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/omni-cx/01-kpi.jpg",
     "kind": "image",
     "title": "KPIの構造",
     "caption": "理想の顧客体験（CX）と従業員体験（EX）を分けて定義し、相関・因果の分析でスタッフ別の評価につなげるKPIの構造。提案資料の実ページで、社名・ブランド名・ツール名・個人名は伏せています。",
     "alt": "CX最大化とEX最適化の2つの枠に、売上・NPS・接客・効率などの指標が木構造で並ぶ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/omni-cx/05-roadmap.jpg",
     "kind": "image",
     "title": "実施ロードマップ",
     "caption": "スタッフ投稿ツールの導入準備から、オムニチャネル化の検証、変革までを3つの段階に分けた9か月の計画。提案資料の実ページで、社名・ブランド名・ツール名・個人名は伏せています。",
     "alt": "3段階の行と月の列に、作業の帯が並ぶガントチャート",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.562
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "STRATEGY",
     "tag": "提案資料",
     "src": "assets/works/omni-cx/03-strategy.jpg",
     "alt": "店舗とECの販売チャネル、在庫チャネル、倉庫の関係を線でつないだ図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "どの売り場でも買える仕組み",
     "ratio": 0.562
    },
    {
     "type": "image",
     "name": "CX",
     "tag": "提案資料",
     "src": "assets/works/omni-cx/06-cx.jpg",
     "alt": "5行×3列の表に、体験の強化案が色分けされた枠で並ぶ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "あるべき顧客体験の定義",
     "ratio": 0.562
    },
    {
     "type": "image",
     "name": "KPI",
     "tag": "提案資料",
     "src": "assets/works/omni-cx/01-kpi.jpg",
     "alt": "CX最大化とEX最適化の2つの枠に、売上・NPS・接客・効率などの指標が木構造で並ぶ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "KPIの構造",
     "ratio": 0.562
    },
    {
     "type": "image",
     "name": "ROADMAP",
     "tag": "提案資料",
     "src": "assets/works/omni-cx/05-roadmap.jpg",
     "alt": "3段階の行と月の列に、作業の帯が並ぶガントチャート",
     "focus": "50% 40%",
     "tone": "light",
     "title": "実施ロードマップ",
     "ratio": 0.562
    }
   ],
   "no": "14",
   "links": []
  },
  {
   "id": "price-research",
   "label": "料金と会員制度の調査・分析",
   "title": "PRICING SCIENCE",
   "kicker": "PRICING / STATISTICS",
   "industry": "モビリティサービス",
   "year": "2024–2025",
   "status": "調査・戦略検討（継続支援）",
   "tags": [
    "pricing",
    "stats",
    "research",
    "loyalty",
    "kpi",
    "f-mobility"
   ],
   "subtitle": "価格の受け止め方、属性ごとの効き方、需要の弾力性から、料金と会員制度を考える",
   "summary": "移動サービスの料金と会員制度の見直しに向けて、市場・競合の料金を整理し、価格受容性の調査と利用データの分析を組み合わせて論点を整理した。外食チェーンの地域ごとの価格差を物差しにして地域料金を考えるなど、数字の読み方そのものから提案している。ここでは、価格の分析で使う手法を図で示す。",
   "can": [
    "価格感度測定（PSM）と、購入意向を加えたNMSへの拡張",
    "コンジョイント分析（階層ベイズ）による部分効用と支払意思額",
    "価格弾力性の推定と、利益が最大になる価格の検討",
    "他業種の地域価格差を物差しにした地域料金の検討",
    "会員制度・オプションの論点整理"
   ],
   "process": [
    "市場・競合の料金体系の整理",
    "価格受容性調査（PSM）の設計と、受け入れられる価格帯の検討",
    "外食チェーンの地域別の価格差を物差しにした地域料金の分析と、会員制度の論点整理"
   ],
   "team": [
    "lead",
    "analyst",
    "stat",
    "researchd"
   ],
   "note": "調査の一部は外部の協力者と実施しました。ここに載せている図は、価格の分析で使う手法を示す模式図で、数値は架空です。実際の料金・顧客データ・成果は含みません。",
   "tape": [
    "PSM",
    "CONJOINT",
    "ELASTICITY",
    "WTP"
   ],
   "gallery": [
    {
     "src": "assets/works/price-research/01-psm.jpg",
     "kind": "image",
     "title": "価格感度測定（PSM）とNMS拡張",
     "caption": "「安すぎる・安い・高い・高すぎる」の累積分布から受容価格帯と4つの交点を求め、購入確率と期待収益の最大点まで延ばす分析（模式図・数値はすべて架空）",
     "alt": "4本の累積曲線とOPP・IPP・PMC・PMEの交点、右に購入確率曲線と期待収益の曲線",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/price-research/02-conjoint.jpg",
     "kind": "image",
     "title": "コンジョイント分析（階層ベイズ）",
     "caption": "料金・期間・特典などの水準ごとの効用を個人別に推定し、属性の重要度、支払意思額、市場シェアの試算までつなげる分析（模式図・数値はすべて架空）",
     "alt": "水準ごとの部分効用と信用区間、属性重要度の横棒、支払意思額の式、市場シミュレーションの帯グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/price-research/03-elasticity.jpg",
     "kind": "image",
     "title": "価格弾力性と最適価格",
     "caption": "対数線形回帰で価格弾力性を推定し、価格はしごの購入意向と合わせて、限界費用のもとで利益が最大になる価格を導く分析（模式図・数値はすべて架空）",
     "alt": "対数-対数の散布図と回帰直線、価格別の購入意向の棒、弾力性ごとの利益曲線",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "PSM",
     "tag": "模式図",
     "src": "assets/works/price-research/01-psm.jpg",
     "alt": "4本の累積曲線とOPP・IPP・PMC・PMEの交点、右に購入確率曲線と期待収益の曲線",
     "focus": "50% 40%",
     "tone": "light",
     "title": "価格感度測定（PSM）とNMS拡張",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "CONJOINT",
     "tag": "模式図",
     "src": "assets/works/price-research/02-conjoint.jpg",
     "alt": "水準ごとの部分効用と信用区間、属性重要度の横棒、支払意思額の式、市場シミュレーションの帯グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "コンジョイント分析（階層ベイズ）",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "ELASTICITY",
     "tag": "模式図",
     "src": "assets/works/price-research/03-elasticity.jpg",
     "alt": "対数-対数の散布図と回帰直線、価格別の購入意向の棒、弾力性ごとの利益曲線",
     "focus": "50% 40%",
     "tone": "light",
     "title": "価格弾力性と最適価格",
     "ratio": 0.666
    },
    {
     "type": "text",
     "name": "METHOD",
     "heading": "READ<br>THE<br>PRICE.",
     "items": [
      [
       "市場・競合の料金",
       "MARKET"
      ],
      [
       "価格受容性",
       "PSM / NMS"
      ],
      [
       "属性ごとの効き方",
       "CONJOINT"
      ],
      [
       "需要の弾力性",
       "ELASTICITY"
      ]
     ],
     "last": "DATA → PRICE POLICY",
     "tone": "accent"
    }
   ],
   "no": "15",
   "results": [],
   "links": []
  },
  {
   "id": "isp-loyalty",
   "label": "顧客理解とロイヤルティ設計",
   "title": "LOYALTY DESIGN",
   "kicker": "CUSTOMER INSIGHT",
   "industry": "通信",
   "year": "2025–2026",
   "status": "継続支援中（チームで参画）",
   "tags": [
    "loyalty",
    "stats",
    "research",
    "cx",
    "kpi",
    "mkt",
    "f-tel"
   ],
   "subtitle": "通信サービスの解約を減らすために、顧客を心理と行動の2軸で分ける",
   "summary": "通信サービスを対象に、契約データ、アンケート、デプスインタビューを組み合わせて顧客を6つのタイプに分け、離脱の見通し、タイプごとの打ち手、ロイヤルティプログラムの案と投資対効果までを整理した。",
   "can": [
    "契約データ・アンケート・インタビューの統合分析",
    "心理×行動のクラスタリング（6タイプ）",
    "解約の生存時間分析（カプラン・マイヤー、Cox比例ハザード）",
    "満足・推奨の要因分析（Shapley値）",
    "ロイヤルティプログラムの設計と投資対効果の試算"
   ],
   "process": [
    "クラスタリングによる顧客セグメントの設計（心理×行動の6タイプ）",
    "加入・離脱の予測モデル、投資対効果のシナリオ、KPIの構造化",
    "プログラム案の設計と、デプス調査の分析レポート（Web）の作成"
   ],
   "team": [
    "lead",
    "analyst",
    "stat",
    "researchd",
    "crm",
    "mktc"
   ],
   "note": "プロジェクトチームの一員として、分析と資料作成を担当しました。事業者名・地域名・実数値は伏せて掲載しています。統計の図（生存時間分析・セグメンテーション・要因分析）は手法を示す模式図で、数値は架空です。",
   "tape": [
    "6 TYPES",
    "SURVIVAL",
    "SHAPLEY",
    "ROI"
   ],
   "gallery": [
    {
     "src": "assets/works/isp-loyalty/30-survival.jpg",
     "kind": "image",
     "title": "解約の生存時間分析",
     "caption": "顧客タイプ別の継続率をカプラン・マイヤー法で比べ、Cox比例ハザードモデルで解約を早める・遅らせる要因を分解する分析（模式図・数値はすべて架空）",
     "alt": "6本の生存曲線とリスク集合数の表、ハザード比のフォレストプロット",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/isp-loyalty/31-segmentation.jpg",
     "kind": "image",
     "title": "心理×行動のセグメンテーション",
     "caption": "心理と行動の変数を主成分に縮約し、ウォード法で6つのクラスターに分け、シルエット係数で分かれ方の妥当性を確かめる分析（模式図・数値はすべて架空）",
     "alt": "主成分のバイプロットに6つのクラスターの楕円、樹形図、シルエット図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/isp-loyalty/32-drivers.jpg",
     "kind": "image",
     "title": "満足・推奨の要因分析",
     "caption": "項目間の相関構造を階層クラスタ順に並べて読み、推奨意向の説明力をShapley値で要因ごとに公平に配分する分析（模式図・数値はすべて架空）",
     "alt": "並べ替えた相関行列のヒートマップ、Shapley値の横棒、推奨意向の分布",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/isp-loyalty/11-segment-six-types.jpg",
     "kind": "image",
     "title": "心理×行動の6タイプ",
     "caption": "継続意向（心理）と施策への反応（行動）の2軸で契約者を6タイプに分けたセグメンテーションの実ページで、母集団と構成比は伏せています。",
     "alt": "濃紺地に青・紫・灰・橙・朱・灰の6つのタイプが2段3列に並び、各タイプに名称と伏せ字の構成比が入るマトリクス",
     "focus": "50% 55%",
     "tone": "dark",
     "ratio": 0.562
    },
    {
     "src": "assets/works/isp-loyalty/20-churn-forecast.jpg",
     "kind": "image",
     "title": "加入・離脱の推移予測モデル",
     "caption": "過去の加入・離脱の推移から季節性とトレンドを学習し、5年先までを信頼区間つきで予測した状態空間モデルのページで、縦軸の人数は消しています。",
     "alt": "青い加入者と赤い離脱者の月次推移の折れ線と、右側に信頼区間の帯がついた予測、逆転時期を示すオレンジの縦線",
     "focus": "50% 55%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/isp-loyalty/13-program-alpha.jpg",
     "kind": "image",
     "title": "プログラム案α（ベン図）",
     "caption": "お客様・家族や身近な人・自社サービスの3者を贈り物と応援でつなぐロイヤルティプログラム案のコンセプトページで、サービス名は伏せています。",
     "alt": "左にプログラム名とコンセプト文、右に3つの円が矢印と色帯でつながる図",
     "focus": "60% 50%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/isp-loyalty/18-roi-scenarios.jpg",
     "kind": "image",
     "title": "投資対効果の4シナリオ",
     "caption": "真の悲観・悲観・中位・楽観の4シナリオで投資対効果を試算したページの実物で、投資額・前提条件・ROI値はすべて伏せています。",
     "alt": "赤・黄・青・緑の4列のカードに、伏せ字のROI倍率、総戻り、前提条件、想定リフトが並ぶ",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/isp-loyalty/02-loyalty-implications.jpg",
     "kind": "image",
     "title": "ロイプロ設計への示唆（継続・離脱の心理マップ）",
     "caption": "インタビューから抽出した「変えない理由」と「変える理由」を対比させたレポートの実ページで、事業者名と割合の数値は伏せています。",
     "alt": "左に黒い見出しの「変えない理由」、右に赤い見出しの「変える理由」が4行ずつ並び、各行に伏字の割合",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/isp-loyalty/03-ma-offer-design.jpg",
     "kind": "image",
     "title": "MAトリガー別オファー設計",
     "caption": "契約満了・機種変更・引越し等のタイミング別にリスクとオファーを設計した表の実ページで、事業者名・競合名・金額は伏せています。",
     "alt": "黒いヘッダの表にタイミング・リスク（最高・高・中・奪回のラベル）・顧客心理・推奨オファー・根拠人物が並ぶ",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/isp-loyalty/04-loyalty-roadmap.jpg",
     "kind": "image",
     "title": "ロイプロ実装ロードマップ",
     "caption": "土台構築・接点設計・経済圏化の3フェーズでロイヤルティプログラムの実装手順を示した実ページで、事業者名・提携先名・KPIの数値は伏せています。",
     "alt": "黒・紺・深緑の3枚のフェーズカードに、必須・推奨・発展のタグ付きの施策とKPI",
     "focus": "50% 40%",
     "tone": "dark",
     "ratio": 0.561
    },
    {
     "src": "assets/works/isp-loyalty/06-staged-roadmap.jpg",
     "kind": "image",
     "title": "段階ロードマップ（3ステップ）",
     "caption": "10軸を段階的に使えるようにする3フェーズのロードマップの実ページで、事業者名・ツール名を一般名に置換し、費用規模は伏せています。",
     "alt": "青・黄・緑の枠で区切ったPhase 1〜3の箱に、軸の記号と具体施策・コスト規模（伏字）の箇条書き",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.624
    },
    {
     "src": "assets/works/isp-loyalty/07-six-segment-master.jpg",
     "kind": "image",
     "title": "6セグメント×13軸のマスター比較表",
     "caption": "6つの顧客セグメントを13の軸で比較したマスター表の実ページで、事業者名・地域名と実数値は伏せています。",
     "alt": "紺のヘッダにA〜Fの6セグメントが並び、行に構成比・推定件数・男性比率などが伏字で入った比較表",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/isp-loyalty/12-design-principles.jpg",
     "kind": "image",
     "title": "ロイヤルティプログラムの設計5原則",
     "caption": "国内外の事例から導いたロイヤルティプログラムの設計5原則を、事例の要点と打ち手のヒントとともに整理した実ページで、事例企業名は記号に置き換えています。",
     "alt": "P1〜P5の5つの原則のカードが2段に並び、各カードに原則名、事例の要点、赤い帯の打ち手が入る",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/isp-loyalty/14-program-beta-table.jpg",
     "kind": "image",
     "title": "プログラム案β（経年解放テーブル）",
     "caption": "契約年数に応じて機能や特典を選んで解放していくロイヤルティプログラム案の設計表の実ページで、サービス名は伏せています。",
     "alt": "緑の枠の中に、加入初月から60か月目までの時間軸と、各時点で選べる2択の特典、右側に節目のギフトが並ぶ表",
     "focus": "45% 55%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/isp-loyalty/15-exec-summary.jpg",
     "kind": "image",
     "title": "補足資料のエグゼクティブサマリー",
     "caption": "セグメントの妥当性・継続改善・投資対効果の3つの結論を30秒で読めるようにまとめた補足資料の要約ページで、構成比・人数・投資額は伏せています。",
     "alt": "青・黄・緑の縦線のついた3枚のカードに結論、根拠、大きな指標（一部伏せ字）が並ぶ",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/isp-loyalty/16-segment-axis-catalog.jpg",
     "kind": "image",
     "title": "セグメント軸10種のカタログ",
     "caption": "属性から心理×行動まで10種類のセグメント軸を、取得難易度・行動への効き・経済価値・自社への適合度で比べた一覧ページの実物です。",
     "alt": "紺の見出しの表に10のセグメント軸と星や記号の評価が並び、採用した心理×行動の行が色付けされている",
     "focus": "45% 50%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/isp-loyalty/17-axis-industry-matrix.jpg",
     "kind": "image",
     "title": "軸×業態の適合マトリクス",
     "caption": "10業態×10軸の適合度を記号で総当たり評価し、通信業に効く主軸を導いたマトリクスの実ページです。",
     "alt": "縦に10の業態、横に10のセグメント軸を並べ、◎○△×で適合度を示した表と、下に4つの原則のまとめ",
     "focus": "45% 45%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/isp-loyalty/19-kpi-structure.jpg",
     "kind": "image",
     "title": "KGIとKPIの寄与構造",
     "caption": "経営目標から5つのKPIへの寄与構造と、各KPIの観測頻度・データソース・担当を整理したページの実物で、目標値・金額は伏せています。",
     "alt": "上部の黒いKGIの箱から5色のKPIカードへ線が伸び、下にKPIごとの観測タイミングとデータソースの表",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.562
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "SURVIVAL",
     "tag": "模式図",
     "src": "assets/works/isp-loyalty/30-survival.jpg",
     "alt": "6本の生存曲線とリスク集合数の表、ハザード比のフォレストプロット",
     "focus": "50% 40%",
     "tone": "light",
     "title": "解約の生存時間分析",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "SEGMENT",
     "tag": "模式図",
     "src": "assets/works/isp-loyalty/31-segmentation.jpg",
     "alt": "主成分のバイプロットに6つのクラスターの楕円、樹形図、シルエット図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "心理×行動のセグメンテーション",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "6 TYPES",
     "tag": "資料",
     "src": "assets/works/isp-loyalty/11-segment-six-types.jpg",
     "alt": "濃紺地に青・紫・灰・橙・朱・灰の6つのタイプが2段3列に並び、各タイプに名称と伏せ字の構成比が入るマトリクス",
     "focus": "50% 55%",
     "tone": "dark",
     "title": "心理×行動の6タイプ",
     "ratio": 0.562
    },
    {
     "type": "image",
     "name": "ROI",
     "tag": "資料",
     "src": "assets/works/isp-loyalty/18-roi-scenarios.jpg",
     "alt": "赤・黄・青・緑の4列のカードに、伏せ字のROI倍率、総戻り、前提条件、想定リフトが並ぶ",
     "focus": "50% 50%",
     "tone": "light",
     "title": "投資対効果の4シナリオ",
     "ratio": 0.562
    }
   ],
   "no": "16",
   "results": [],
   "links": []
  },
  {
   "id": "app-growth",
   "label": "公式アプリの改善計画",
   "title": "APP GROWTH",
   "kicker": "APP / CX ROADMAP",
   "industry": "通信",
   "year": "2026",
   "status": "進行中（チームで参画）",
   "tags": [
    "cx",
    "ui",
    "web",
    "research",
    "kpi",
    "f-tel"
   ],
   "subtitle": "案を広く出し、社員の票で絞り、実現できる順に並べる",
   "summary": "通信サービスの公式アプリについて、すぐ直せる画面の改善から新しい体験まで、案を40あまり出した。似た案を束ねて11案にし、1案1枚に画面の流れと思い浮かべるお客さまを描いて、お客さまに一番近い社員の票で7案に絞った。そのうえで、アプリが育つ4つの段階と見る数字を決め、システムの刷新までの時間に沿って出す順番を並べた。",
   "can": [
    "改善案の洗い出しと、制約の整理",
    "1案1枚の投票の資料と、社員アンケートの設計・集計",
    "票の読み解きと、進める案の決め方",
    "アプリが育つ段階と、見る数字（KPI）の設計",
    "出す順番とスケジュールの設計"
   ],
   "process": [
    "基盤の改善と新しい体験の案を広く出し、似た案を束ねて11案にまとめる",
    "1案1枚の資料で社員に3つずつ選んでもらい、点数・層・自由記述から進める7案を決める",
    "アプリが育つ4つの段階と見る数字を決め、システムの刷新に合わせて出す順番を並べる"
   ],
   "team": [
    "lead",
    "planner",
    "researchd",
    "designer",
    "sysd"
   ],
   "note": "プロジェクトチームの一員として参画しています。図は考え方と進め方を示す模式図で、数値は架空です。事業者名・地域名・画面の実物は伏せています。",
   "tape": [
    "11 IDEAS",
    "VOTE",
    "7 PICKS",
    "4 STAGES"
   ],
   "gallery": [
    {
     "src": "assets/works/app-growth/01-narrowing.jpg",
     "kind": "image",
     "title": "広く出して、票で絞る",
     "caption": "基盤の改善と新しい体験の案を40あまり出し、似た案を束ねて11案に。社員の票で、上位の5案と票に関わらず進める2案の7案に絞り、出す順番を決める（模式図・数値は架空）",
     "alt": "左から右へ、42件、11案、11案、7案と低くなる4本の棒と、下の時間の線",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/app-growth/02-vote-result.jpg",
     "kind": "image",
     "title": "票の集まり方",
     "caption": "1位3点・2位2点・3位1点で数えた11案の点数と、点数・層・自由記述から読んだこと（模式図・数値は架空）",
     "alt": "赤と灰青の横棒が点数の順に並び、右に読んだことの3つの要点",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/app-growth/03-one-idea-sheet.jpg",
     "kind": "image",
     "title": "1案1枚の投票の資料",
     "caption": "案の名前と結論の1行、画面の流れ、思い浮かべるお客さま、うれしい点と気をつけること、いつ出せるかを1枚にまとめる（模式図・お客さまは架空）",
     "alt": "左に3台のスマートフォンの画面の流れ、右にお客さまの場面とうれしい点、下に出せる時期の帯",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/app-growth/04-growth-stages.jpg",
     "kind": "image",
     "title": "育ち方の4つの段階",
     "caption": "分かる・知らせる・一人ずつ・報われるの4つの段階と、登録・利用・行動・成果のステップで見る数字。解約を減らす力を、つながる人の数と一人あたりの効き目に分ける（模式図）",
     "alt": "右上がりの4段の箱、下に4つのステップの箱と、掛け算の式",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "FUNNEL",
     "tag": "模式図",
     "src": "assets/works/app-growth/01-narrowing.jpg",
     "alt": "左から右へ、42件、11案、11案、7案と低くなる4本の棒と、下の時間の線",
     "focus": "50% 40%",
     "tone": "light",
     "title": "広く出して、票で絞る",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "VOTE",
     "tag": "模式図",
     "src": "assets/works/app-growth/02-vote-result.jpg",
     "alt": "赤と灰青の横棒が点数の順に並び、右に読んだことの3つの要点",
     "focus": "50% 40%",
     "tone": "light",
     "title": "票の集まり方",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "SHEET",
     "tag": "模式図",
     "src": "assets/works/app-growth/03-one-idea-sheet.jpg",
     "alt": "左に3台のスマートフォンの画面の流れ、右にお客さまの場面とうれしい点、下に出せる時期の帯",
     "focus": "50% 40%",
     "tone": "light",
     "title": "1案1枚の投票の資料",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "STAGES",
     "tag": "模式図",
     "src": "assets/works/app-growth/04-growth-stages.jpg",
     "alt": "右上がりの4段の箱、下に4つのステップの箱と、掛け算の式",
     "focus": "50% 40%",
     "tone": "light",
     "title": "育ち方の4つの段階",
     "ratio": 0.666
    }
   ],
   "results": [],
   "links": [],
   "no": "17"
  },
  {
   "id": "fx-loyalty",
   "label": "リブランディング調査・ロイヤルティ",
   "title": "BRAND & LOYALTY",
   "kicker": "FINANCE",
   "industry": "金融",
   "year": "2025–2026",
   "status": "2026年7月に一区切り",
   "tags": [
    "brand",
    "loyalty",
    "research",
    "stats",
    "kpi",
    "f-fin"
   ],
   "subtitle": "消費者調査から、ブランド体系、ロイヤルティプログラムの設計まで",
   "summary": "金融サービスの事業者とともに、消費者調査でブランドの課題を確かめ、ブランド体系や名称の検討を支援した。続いて取引データの分析から顧客を層に分け、ランクと特典の仕組みを持つロイヤルティプログラムを設計した。",
   "can": [
    "消費者調査の設計・分析と、ブランド体系の比較",
    "取引データのクラスタリングと再セグメント分析",
    "ローレンツ曲線・ジニ係数による取引の集中度とランクの閾値",
    "回帰分析（重回帰・ロジスティック）による要因の推定",
    "ランク条件・特典・費用の試算を含むプログラム設計"
   ],
   "process": [
    "進め方の設計、消費者調査の設計・分析、ブランド体系・タッチポイント・名称案の比較",
    "取引データのクラスタリングと再セグメント分析（Webレポート）",
    "ランク条件・特典・費用の試算を含むロイヤルティプログラムの設計"
   ],
   "team": [
    "lead",
    "researchd",
    "analyst",
    "stat",
    "crm",
    "mktc"
   ],
   "note": "ロゴ・ビジュアルのデザインは別の会社が担当しています。資料は実物から、社名・商品名・実数値を伏せて掲載しています。集中度と回帰分析の図は手法を示す模式図で、数値は架空です。",
   "tape": [
    "RESEARCH",
    "BRAND",
    "RANK",
    "REWARD"
   ],
   "gallery": [
    {
     "src": "assets/works/fx-loyalty/30-lorenz.jpg",
     "kind": "image",
     "title": "取引の集中度とランクの閾値",
     "caption": "ローレンツ曲線とジニ係数で取引の偏りを測り、売上寄与の境目にランクの閾値を置き、RFMの分布をクラスター別に確かめる分析（模式図・数値はすべて架空）",
     "alt": "ローレンツ曲線とランクの閾値の縦線、ジニ係数の式、RFMのヒートマップ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/fx-loyalty/31-regression.jpg",
     "kind": "image",
     "title": "回帰分析の推定結果",
     "caption": "利用額を重回帰で、継続をロジスティック回帰で説明し、係数・有意性・多重共線性・残差の正規性まで一枚で点検する分析（模式図・数値はすべて架空）",
     "alt": "論文の体裁の推定結果の表と、残差のQ-Qプロット、残差と予測値の散布図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/fx-loyalty/15-two-programs-pyramid.jpg",
     "kind": "image",
     "title": "2つのロイヤルティプログラム",
     "caption": "ロイヤル層向けとマス層向けの2つのプログラムを分けて設計する考え方を、ランクのピラミッドで示したページの実物で、プログラム名は一般名にしています。",
     "alt": "濃い青から水色へ段階的に広がるランクのピラミッドと、上位層・マス層それぞれの対象顧客の説明",
     "focus": "35% 55%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/fx-loyalty/12-brand-structure.jpg",
     "kind": "image",
     "title": "お客様から見たブランドのありたき姿",
     "caption": "企業・プロダクト・お客様の三角形と、パーセプション・コーポレート・プロダクト・UXの4層でブランドのありたき姿を示したページの実物です。",
     "alt": "左に3つの円を頂点にした三角形、右に4層のブランド体系と商品群の箱が並ぶ図",
     "focus": "50% 55%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/fx-loyalty/01-rank-headcount.jpg",
     "kind": "image",
     "title": "ランク別の対象者数（設計試算）",
     "caption": "ロイヤルティプログラムのランク条件ごとに対象者数を試算したレポートの実ページで、事業者名と人数・金額などの実数値は伏せています。",
     "alt": "紺の見出し帯の下に、プラチナ〜ブロンズとランク保有者計の伏字の人数カード、灰と赤の棒グラフ（目盛りは伏字）",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/fx-loyalty/02-ticket-economics.jpg",
     "kind": "image",
     "title": "チケット経済シミュレーション",
     "caption": "ランク別のチケット付与量と原資を試算した表の実ページで、人数・枚数・金額は伏せています。",
     "alt": "ランク別の付与枚数×人数の表、紺の月間配布合計の帯、1枚あたり価値別の原資の表",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.624
    },
    {
     "src": "assets/works/fx-loyalty/04-segment-decision-tree.jpg",
     "kind": "image",
     "title": "再セグメントの判定ツリー",
     "caption": "取引データから顧客を7層に振り分ける判定ツリーの実ページで、閾値の数値は伏せています。",
     "alt": "青い枠の質問Q1〜Q5と、YESで振り分ける色付きのタグ（L1〜L4、X1・X2、A・E等）が縦に並ぶツリー",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.624
    },
    {
     "src": "assets/works/fx-loyalty/05-seven-layer-summary.jpg",
     "kind": "image",
     "title": "7層サマリ（結論）",
     "caption": "再セグメントの結論を7層の表にまとめた実ページで、口座数・収益などの実数値は伏せています。",
     "alt": "黄色い枠の結論ボックスに、層の色タグ・定義・人数・シェア・収益の列が並ぶ表（数値は伏字）",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/fx-loyalty/06-promotion-pipeline.jpg",
     "kind": "image",
     "title": "昇格パイプライン",
     "caption": "整理枠から守護枠へ顧客を引き上げる4段階の昇格パイプラインの実ページで、口座数は伏せています。",
     "alt": "灰・青緑・橙・紫の4つの箱（REVIVE→ENRICH→NURTURE→PROTECT）が矢印でつながる図",
     "focus": "50% 25%",
     "tone": "light",
     "ratio": 0.624
    },
    {
     "src": "assets/works/fx-loyalty/11-two-walls.jpg",
     "kind": "image",
     "title": "マーケティングを阻む2つの壁",
     "caption": "ブランドの分断と顧客寿命の短さという2つの壁を図解したリブランディング計画の課題整理ページで、社名・ブランド名は記号に置き換えています。",
     "alt": "左にコーポレートとサービスの2つのブランドに認知が分かれる図、右に短い顧客寿命から口座数の横ばいにつながる図",
     "focus": "50% 55%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/fx-loyalty/13-goal-outer-inner.jpg",
     "kind": "image",
     "title": "アウター目標とインナー目標",
     "caption": "社外への認知（アウター）と社内への浸透（インナー）を左右の円に分け、それぞれの状態目標と主要KPIを示したゴール設定ページの実物です。",
     "alt": "青と赤の2つの大きな円が重なり、それぞれに状態目標と主要KPIの箇条書きが入る図",
     "focus": "50% 55%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/fx-loyalty/16-program-overview.jpg",
     "kind": "image",
     "title": "オンボーディングとグロースを組み合わせた全体像",
     "caption": "口座開設から再入金までの行動をトリガーと報酬でつなぎ、オンボーディング区間とグロース区間を組み合わせたプログラムの全体像のページの実物です。",
     "alt": "黄色と紺の2層の帯の上に、口座開設・初回入金・初回取引・再入金・追加の白い箱が矢印で並び、上下にトリガーと報酬の枠が付く",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/fx-loyalty/17-rank-conditions.jpg",
     "kind": "image",
     "title": "ランク条件と恩恵",
     "caption": "ランクごとの適応条件と獲得チケット、昇降格のルールをピラミッドと表で示した設計ページの実物で、条件の金額・取引量と想定口座数は伏せています。",
     "alt": "左にランクのピラミッドと昇降格の矢印、右にランク適応条件（伏せ字）・恩恵・想定口座数（伏せ字）の表",
     "focus": "50% 60%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/fx-loyalty/18-reward-map.jpg",
     "kind": "image",
     "title": "報酬の2軸マップ",
     "caption": "実利⇔心理的ベネフィット、汎用⇔サービス特化の2軸で報酬案を4象限に整理し、行動喚起力と対象者数の違いを示したページの実物です。",
     "alt": "十字の2軸で区切られた4象限に報酬の例が並び、四隅の黄色い箱に象限ごとの役割と構成比率の目安が入る図",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.562
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "RANK",
     "tag": "模式図",
     "src": "assets/works/fx-loyalty/30-lorenz.jpg",
     "alt": "ローレンツ曲線とランクの閾値の縦線、ジニ係数の式、RFMのヒートマップ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "取引の集中度とランクの閾値",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "MODEL",
     "tag": "模式図",
     "src": "assets/works/fx-loyalty/31-regression.jpg",
     "alt": "論文の体裁の推定結果の表と、残差のQ-Qプロット、残差と予測値の散布図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "回帰分析の推定結果",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "PROGRAM",
     "tag": "資料",
     "src": "assets/works/fx-loyalty/15-two-programs-pyramid.jpg",
     "alt": "濃い青から水色へ段階的に広がるランクのピラミッドと、上位層・マス層それぞれの対象顧客の説明",
     "focus": "35% 55%",
     "tone": "light",
     "title": "2つのロイヤルティプログラム",
     "ratio": 0.562
    },
    {
     "type": "image",
     "name": "BRAND",
     "tag": "資料",
     "src": "assets/works/fx-loyalty/12-brand-structure.jpg",
     "alt": "左に3つの円を頂点にした三角形、右に4層のブランド体系と商品群の箱が並ぶ図",
     "focus": "50% 55%",
     "tone": "light",
     "title": "お客様から見たブランドのありたき姿",
     "ratio": 0.562
    }
   ],
   "no": "18",
   "results": [],
   "links": []
  },
  {
   "id": "owned-media",
   "label": "オウンドメディア戦略・KPI",
   "title": "OWNED MEDIA",
   "kicker": "MEDIA STRATEGY",
   "industry": "自動車",
   "year": "2026",
   "status": "継続支援中（協力会社として参画）",
   "tags": [
    "media",
    "kpi",
    "stats",
    "mkt",
    "web",
    "bi",
    "f-auto"
   ],
   "subtitle": "自社サイトやアプリを「媒体」として扱い、事業部門のKPIにつなぐ",
   "summary": "自動車メーカーの国内向けオウンドメディアについて、規模・来訪者・広告面を媒体資料（メディアパック）の形で整理し、事業部門ごとのKPIとつなぐ提案と運用設計を行った。統計的な効果検証のガイド、レポートとダッシュボードの設計、サイト改修のオリエンまで。2026年の後半は、実績の見せ方を8つの型に整理し、毎月同じ形で読める月刊の報告と、検索と販売台数の回帰で売れ方を読む見方を加えた。",
   "can": [
    "オウンドメディアの媒体資料（メディアパック）化",
    "事業KPIからメディアKPIまでのツリー",
    "統計的な効果検証のガイド",
    "実績の見せ方の8つの型",
    "月刊の報告とダッシュボードの設計",
    "検索と販売台数の回帰分析",
    "サイト改修のオリエン・ワイヤーフレーム"
   ],
   "process": [
    "オウンドメディアを媒体資料として整理し、事業部門向けの提案を作成",
    "事業KPIからオウンドメディアKPIまでのツリーと、隔週の管理・レポートの設計",
    "アクセス解析データを統計的に検証したメディアガイドと、サイト改修のオリエン・ワイヤーフレーム",
    "実績の見せ方を8つの型にまとめ、毎月同じ5つの定点で組む月刊の報告と、検索と台数の回帰の読み方を加える"
   ],
   "team": [
    "lead",
    "analyst",
    "stat",
    "mktc",
    "prodd",
    "pm"
   ],
   "note": "協力会社として参画した案件です。資料は実物から、社名・サービス名・車種名・競合名と数値を伏せて掲載しています。2026年の後半に足した3つの図は模式図で、数値は架空です。",
   "tape": [
    "MEDIA PACK",
    "KPI TREE",
    "REPORT"
   ],
   "gallery": [
    {
     "src": "assets/works/owned-media/02-owned-media-map.jpg",
     "kind": "image",
     "title": "オウンド全体像（5レイヤー）",
     "caption": "自社のオウンドメディア群をHUB・ENGAGE・REACH・STORY・RELATIONの5レイヤーで整理した放射図の実ページで、サービス名を一般名に置換し、規模の数値は伏せています。",
     "alt": "中央の赤い円HUBから、STORY・ENGAGE・RELATION・REACHの4つの円へ点線が伸びる放射図と、下に規模感の4セル",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/owned-media/30-eight-types.jpg",
     "kind": "image",
     "title": "実績の見せ方の8つの型",
     "caption": "規模・ハイライト事例・事業部別・KPIの木・反響・ランキング・推移・平均との差の8つの型を、伝えたいことと相手から選べるようにした見本帳の構成（模式図・数値は架空）",
     "alt": "2段4列のカードに、型の名前、伝えたいこと、相手、小さなグラフの絵",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/owned-media/31-monthly-report.jpg",
     "kind": "image",
     "title": "月刊の報告の組み方",
     "caption": "表紙と今月の数字のあとに、毎月同じ形の5つの定点を並べ、特集は巻末に置く。毎月同じ形で出す12の順位と、読みやすくするために決めたこと（模式図）",
     "alt": "9枚のページの縮図が左から並び、下に12の順位の一覧と4つの決めごと",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/owned-media/32-search-sales-regression.jpg",
     "kind": "image",
     "title": "検索と販売台数の回帰",
     "caption": "車種ごとの検索数から見込める台数を回帰で出し、実際の台数が見込みの何倍かを並べて、売れ方の理由を確かめる（模式図・数値はすべて架空）",
     "alt": "対数目盛の散布図に回帰の線と帯、見込みを超えた車種が赤、下回った車種が青。右に倍率の横棒",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/owned-media/03-media-kpi-heatmap.jpg",
     "kind": "image",
     "title": "メディア指標×事業KPI 相性マップ",
     "caption": "どのメディア指標がどの事業KPIに効くかを濃淡で示した相性マップの実ページで、サービス名・事業部名を置換しています。",
     "alt": "横に事業KPI6列、縦にメディア指標12行のヒートマップ。濃い赤が主力、薄い黄色が補助",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/owned-media/04-channel-profile.jpg",
     "kind": "image",
     "title": "チャネル別プロファイル（公式サイト）",
     "caption": "各オウンドチャネルを1ページの媒体資料にしたチャネルプロファイルの実ページで、サイト名・車種名を置換し、規模や利用者属性の実数値は伏せています。",
     "alt": "上に伏字の規模KPI4枚、左に特性・利用者属性の表と事例、右に6軸レーダーと推奨事業・指標・掲載仕様のカード",
     "focus": "45% 40%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/owned-media/11-mediapack-summary.jpg",
     "kind": "image",
     "title": "MEDIA PACKのエグゼクティブ・サマリー",
     "caption": "自社サイトを「広告媒体」として事業部門に売り込むために作った媒体資料の要約ページで、サイト名と実数は伏せています。",
     "alt": "赤・橙・青・緑の4枚のカードに伏せ字の指標と要点、下部に結論の帯が並ぶページ",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/owned-media/12-mediapack-personas.jpg",
     "kind": "image",
     "title": "来訪者の3類型",
     "caption": "サイト来訪者を情報収集・購買直前・既存オーナーの3類型に分け、接客シナリオを設計した媒体資料のページで、構成比などの実数は伏せています。",
     "alt": "青・赤・緑の3列カードに来訪者タイプ、構成比（伏せ字）、主な訪問ページ、心理、提案接客が並ぶ",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/owned-media/13-mediapack-positioning.jpg",
     "kind": "image",
     "title": "媒体ポジショニングマップ",
     "caption": "購買意向とリーチの2軸で自社サイトと他媒体を比べたポジショニングマップの実ページで、比較媒体名は記号に置き換えています。",
     "alt": "2軸の散布図に大きさの異なる円が置かれ、右に媒体別の差別化ポイントが並ぶページ",
     "focus": "35% 50%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/owned-media/14-mediapack-inventory.jpg",
     "kind": "image",
     "title": "ファネル別12の広告在庫",
     "caption": "サイト内の主要12面をファネルの3層に整理し、それぞれを広告在庫として示した一覧ページの実物で、トラフィック数値は伏せています。",
     "alt": "青・紫・橙の3段に4つずつ、計12枚のタイルがあり、各タイルに面の名前と伏せ字の月間数値が入る",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/owned-media/15-mediapack-packages.jpg",
     "kind": "image",
     "title": "目的別4パッケージ",
     "caption": "認知・検討・来店・既存再購買の目的別に広告パッケージを設計したページの実物で、想定imp・CVR・価格は伏せています。",
     "alt": "赤・橙・青・緑の4列に英字のパッケージ名、目的、使用面、想定値（伏せ字）、価格目安（伏せ字）が並ぶ",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/owned-media/16-mediapack-roi-chain.jpg",
     "kind": "image",
     "title": "投資対効果の因果モデル",
     "caption": "投入・プロセス・成果をつないで投資対効果を示すROIの因果モデルのページで、金額・効果値は伏せています。",
     "alt": "青のINPUT、紫のPROCESS、赤のOUTCOMEの3つの箱が矢印でつながり、下に要点の帯がある",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/owned-media/17-mediaguide-five-axes.jpg",
     "kind": "image",
     "title": "掲載面を選ぶ5つの軸",
     "caption": "どの面に何を載せるかを「面・ボリューム・行動・商材との相性・ユーザー特性」の5軸で見る考え方を示したメディアガイドの実ページです。",
     "alt": "黒・灰・赤・青・緑の5つの箱が×でつながり、各箱に軸の説明が入るページ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/owned-media/18-mediaguide-methods.jpg",
     "kind": "image",
     "title": "効果を確かめる4つの手法",
     "caption": "信頼区間・カイ二乗検定・ロジスティック回帰・平均比の4手法で効果を確かめることを示したメディアガイドの実ページです。",
     "alt": "2×2に並んだ4枚のカードに、手法名と使い方の説明が入るページ",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/owned-media/19-mediaguide-cv-types.jpg",
     "kind": "image",
     "title": "成果を5種別で見る",
     "caption": "サイトの成果をまとめず5つの種別に分けて見る考え方を、構成比のドーナツグラフと定義表で示した実ページで、グラフの数値ラベルは消しています。",
     "alt": "左に数値ラベルのないドーナツグラフ、右に5つの成果種別の定義が並ぶページ",
     "focus": "35% 55%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/owned-media/20-mediaguide-summary.jpg",
     "kind": "image",
     "title": "メディアガイドの結論",
     "caption": "面・訴求・成果の分析結果を4つの要点に絞ったメディアガイドの結論ページの実物で、規模や倍率などの実数は伏せています。",
     "alt": "赤・青・緑・茶の4枚のカードに番号と要点、本文（数値は伏せ字）が並ぶページ",
     "focus": "50% 55%",
     "tone": "light",
     "ratio": 0.562
    },
    {
     "src": "assets/works/owned-media/23-dashboard-image.jpg",
     "kind": "image",
     "title": "オウンドメディアのダッシュボード（イメージ）",
     "caption": "事業KPIまで含めて見られるダッシュボードの提案用イメージ（モック画面）で、社名・車種名・競合名と数値は伏せています。",
     "alt": "暗い配色のダッシュボードのモックに「ダッシュボードイメージ」と重ね書きされたページ。左にメニュー、右に指標カード・ファネル・推移グラフ・ヒートマップが並ぶ",
     "focus": "50% 55%",
     "tone": "light",
     "ratio": 0.563
    },
    {
     "src": "assets/works/owned-media/24-kpi-tree.jpg",
     "kind": "image",
     "title": "事業KPIとオウンドメディアKPIのツリー",
     "caption": "事業KPIからデジタルKPI、オウンドメディアで改善を狙うKPIまでを枝分かれで示したKPIツリーの実ページで、サービス名・車種名は一般名に置き換えています。",
     "alt": "左の黒い事業KPIから3つのデジタルKPIへ、さらに右の8つのオウンドメディアKPIへ枝分かれするツリー。重点指標は赤い箱",
     "focus": "60% 55%",
     "tone": "light",
     "ratio": 0.563
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "MAP",
     "tag": "資料",
     "src": "assets/works/owned-media/02-owned-media-map.jpg",
     "alt": "中央の赤い円HUBから、STORY・ENGAGE・RELATION・REACHの4つの円へ点線が伸びる放射図と、下に規模感の4セル",
     "focus": "50% 45%",
     "tone": "light",
     "title": "オウンド全体像（5レイヤー）",
     "ratio": 0.625
    },
    {
     "type": "image",
     "name": "INVENTORY",
     "tag": "資料",
     "src": "assets/works/owned-media/14-mediapack-inventory.jpg",
     "alt": "青・紫・橙の3段に4つずつ、計12枚のタイルがあり、各タイルに面の名前と伏せ字の月間数値が入る",
     "focus": "50% 50%",
     "tone": "light",
     "title": "ファネル別12の広告在庫",
     "ratio": 0.563
    },
    {
     "type": "image",
     "name": "DASHBOARD",
     "tag": "画面イメージ",
     "src": "assets/works/owned-media/23-dashboard-image.jpg",
     "alt": "暗い配色のダッシュボードのモックに「ダッシュボードイメージ」と重ね書きされたページ。左にメニュー、右に指標カード・ファネル・推移グラフ・ヒートマップが並ぶ",
     "focus": "50% 55%",
     "tone": "light",
     "title": "オウンドメディアのダッシュボード（イメージ）",
     "ratio": 0.563
    },
    {
     "type": "image",
     "name": "ROI",
     "tag": "資料",
     "src": "assets/works/owned-media/16-mediapack-roi-chain.jpg",
     "alt": "青のINPUT、紫のPROCESS、赤のOUTCOMEの3つの箱が矢印でつながり、下に要点の帯がある",
     "focus": "50% 50%",
     "tone": "light",
     "title": "投資対効果の因果モデル",
     "ratio": 0.563
    }
   ],
   "no": "19",
   "results": [],
   "links": []
  },
  {
   "id": "idea-studio",
   "label": "新規事業ワークショップ",
   "title": "IDEA STUDIO",
   "kicker": "WORKSHOP TOOL",
   "industry": "通信",
   "year": "2026",
   "status": "ワークショップを実施し、事業案の具体化を支援中",
   "tags": [
    "ws",
    "biz",
    "ai",
    "proto",
    "web",
    "f-tel"
   ],
   "subtitle": "社員のアイデアを、その場で事業のかたちにするワークショップ用Webツール",
   "summary": "通信事業者の新規事業ワークショップのために、進行のタイムライン、アイデアの整理、立場の違う審査役との対話、発表用のプレビューまでを一つにしたWebツールを制作した。当日は各チームがこのツールで、60分で1案を発表の形まで仕上げた。その後は、案の数字の裏づけと小さく試す計画をまとめ、対象のお客さまのAIの人格が各案を囲むデジタル座談会で、案のターゲットと伸ばし方を広げた。",
   "can": [
    "ワークショップの進行設計",
    "社会・生活者の変化の整理",
    "進行とアイデア整理のWebツール",
    "立場の異なるAIの審査役との対話",
    "アイデアを発表用の画面にまとめるプレビュー",
    "事業案の清書と、小さく試す計画",
    "AIの人格によるデジタル座談会"
   ],
   "process": [
    "ワークショップの進行設計と、社会・生活者の変化を整理した資料の作成",
    "進行・アイデア整理・発表プレビューを一つにしたWebツールの制作",
    "立場の異なる審査役（AI）にアイデアをぶつけられる対話パネルの設計",
    "ワークショップの振り返りと事業案の清書、AIの人格によるデジタル座談会で案を磨く"
   ],
   "team": [
    "lead",
    "planner",
    "designer",
    "eng"
   ],
   "note": "画面はワークショップのために作ったもので、事業者名・地域名は置き換え、入力はサンプルです。画面内の人物と家の画像は架空のものです。流れの図は模式図です。",
   "tape": [
    "IDEA",
    "PITCH",
    "FEEDBACK"
   ],
   "gallery": [
    {
     "src": "assets/works/idea-studio/01-workshop-console.jpg",
     "kind": "image",
     "title": "当日の進行コンソール",
     "caption": "新規事業ワークショップの進行・タイマー・5つの見本案・3人のAI相談をまとめたWebツールの実画面で、事業者名・地域名・実在人物は置換しています。",
     "alt": "淡い緑の画面。左に当日の進行表、上に10分タイマー、中央に5つの見本案のタブと発表カード、右に3人のAIのアイコン",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/idea-studio/09-after-workshop.jpg",
     "kind": "image",
     "title": "ワークショップの後の流れ",
     "caption": "1回目と2回目のワークショップから、振り返りと清書、5つの案の中間報告、AIによるデジタル座談会、続けるかの判断までの流れと、デジタル座談会のつくり方（模式図）",
     "alt": "上に6つの点を結ぶ時間の線、下に4つの手順の箱",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/idea-studio/02-pitch-hero.jpg",
     "kind": "image",
     "title": "完成発表の体験（顧客の場面）",
     "caption": "見本案を完成した発表として体験するモードの実画面で、事業者名・地域名を置換しています。",
     "alt": "山あいの古民家の写真に「帰れない日も、実家に、気配を。」の白い見出しと引用文、下に場面の切替",
     "focus": "40% 45%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/idea-studio/03-pitch-strengths.jpg",
     "kind": "image",
     "title": "完成発表の体験（強みと目標）",
     "caption": "発表モードで、チームの強みと5年後の目標を示す場面の実画面で、事業者名・地域名を置換し、金額は画面上の入力例です。",
     "alt": "白い画面に3つの視点（使うリソース・向き合う課題・起こしたい変化）と、深緑の帯に5年後・売上・営業利益の入力例",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/idea-studio/04-pitch-service.jpg",
     "kind": "image",
     "title": "完成発表の体験（サービスの体験）",
     "caption": "サービスの体験をスマホの画面イメージで見せる発表モードの実画面で、事業者名・地域名を置換しています。",
     "alt": "左に「通知で終わらない。人の手まで、つながる。」と3つのステップ、右に家の写真と湿度82%の通知を表示したスマホのモック",
     "focus": "55% 45%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/idea-studio/05-ai-judges.jpg",
     "kind": "image",
     "title": "ルールと3人のAI",
     "caption": "経営・暮らし・安心の3つの視点で案を問い返す3人のAI役を紹介する画面の実画面で、実在人物の氏名と写真は置換しています。",
     "alt": "3枚のカードに社長役（無地のシルエット）、真央・27歳、和子・74歳のイラストと役割",
     "focus": "50% 55%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/idea-studio/06-pitch-preview.jpg",
     "kind": "image",
     "title": "発表プレビュー",
     "caption": "チームの議論メモを入力すると発表の形でプレビューされる画面の実画面で、事業者名・地域名を置換しています。",
     "alt": "左にチームの議論メモの入力欄、右に古民家の写真を使った発表のプレビュー",
     "focus": "55% 45%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/idea-studio/08-pitch-experience.webm",
     "kind": "video",
     "title": "完成発表の体験（動画）",
     "caption": "見本案の発表モードを場面ごとに送っていく操作の実画面録画で、事業者名・地域名を置換しています。",
     "alt": "古民家の写真の発表から、強みと目標、スマホのサービス体験へと場面が切り替わる約9秒の動画",
     "focus": "45% 45%",
     "tone": "dark",
     "ratio": 0.562,
     "poster": "assets/works/idea-studio/08-pitch-experience.jpg"
    }
   ],
   "layers": [
    {
     "type": "video",
     "name": "PITCH",
     "tag": "実画面",
     "src": "assets/works/idea-studio/08-pitch-experience.webm",
     "alt": "古民家の写真の発表から、強みと目標、スマホのサービス体験へと場面が切り替わる約9秒の動画",
     "focus": "45% 45%",
     "tone": "dark",
     "title": "完成発表の体験（動画）",
     "ratio": 0.562,
     "poster": "assets/works/idea-studio/08-pitch-experience.jpg"
    },
    {
     "type": "image",
     "name": "PREVIEW",
     "tag": "実画面",
     "src": "assets/works/idea-studio/06-pitch-preview.jpg",
     "alt": "左にチームの議論メモの入力欄、右に古民家の写真を使った発表のプレビュー",
     "focus": "55% 45%",
     "tone": "light",
     "title": "発表プレビュー",
     "ratio": 0.625
    },
    {
     "type": "image",
     "name": "JUDGES",
     "tag": "実画面",
     "src": "assets/works/idea-studio/05-ai-judges.jpg",
     "alt": "3枚のカードに社長役（無地のシルエット）、真央・27歳、和子・74歳のイラストと役割",
     "focus": "50% 55%",
     "tone": "light",
     "title": "ルールと3人のAI",
     "ratio": 0.625
    },
    {
     "type": "image",
     "name": "CONSOLE",
     "tag": "実画面",
     "src": "assets/works/idea-studio/01-workshop-console.jpg",
     "alt": "淡い緑の画面。左に当日の進行表、上に10分タイマー、中央に5つの見本案のタブと発表カード、右に3人のAIのアイコン",
     "focus": "50% 40%",
     "tone": "light",
     "title": "当日の進行コンソール",
     "ratio": 0.625
    }
   ],
   "no": "20",
   "results": [],
   "links": []
  },
  {
   "id": "dealer-demo",
   "label": "販売店向けインタラクティブデモ",
   "title": "DEALER COMMAND",
   "kicker": "INTERACTIVE DEMO",
   "industry": "自動車",
   "year": "2026",
   "status": "提案用デモ（サンプルデータ）",
   "tags": [
    "proto",
    "ui",
    "bi",
    "kpi",
    "web",
    "f-auto"
   ],
   "subtitle": "販売店の成績、取りこぼし、次の打ち手を、ひと続きの画面で見せる",
   "summary": "自動車の販売会社に向けて、販売店の主要指標、指標の深掘り、取りこぼしている機会、施策づくりまでを行き来できるインタラクティブなデモを英語で制作した。21の主要指標、深掘りできるプロセスツリー、比較できるシナリオを7つの画面でつなぐ。",
   "can": [
    "販売店の成績・機会・打ち手をつなぐ7画面の体験設計",
    "21の主要指標と、深掘りできるプロセスツリーのUI",
    "シナリオの比較",
    "英語の提案用デモの実装"
   ],
   "process": [
    "販売店の成績・機会・打ち手をつなぐ7画面の体験設計",
    "21の主要指標と、深掘りできるプロセスツリー・シナリオ比較のUI",
    "英語の提案用デモとしての実装"
   ],
   "team": [
    "lead",
    "designer",
    "eng",
    "analyst"
   ],
   "note": "サンプルデータで動く提案用デモです。社名・国名・販売店名・車名は置き換えています。車両の画像はデモ用に生成したものです。",
   "tape": [
    "KPI",
    "OPPORTUNITY",
    "ACTION"
   ],
   "gallery": [
    {
     "src": "assets/works/dealer-demo/01-monday-cockpit.jpg",
     "kind": "image",
     "title": "週次コックピット",
     "caption": "販売店の週次の打ち手を1画面にまとめたインタラクティブデモの実画面で、ブランド名・国名・販売店名を置換し、数値はサンプル値と公開用の置換値です。",
     "alt": "黒と金の画面。左にBRANDのナビ、中央に「Every opportunity. In motion.」と銀色のコンセプトカー、下にKPIカード",
     "focus": "55% 45%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/dealer-demo/02-core-kpis.jpg",
     "kind": "image",
     "title": "21のコアKPI",
     "caption": "5事業領域21本のコアKPIをカードで一覧にした画面の実画面で、ブランド・国名を置換し、数値は公開用の置換値です。",
     "alt": "黒地に7列のKPIカードが並び、各カードに数値と参照値、進捗の細いバー",
     "focus": "50% 45%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/dealer-demo/03-kpi-explorer.jpg",
     "kind": "image",
     "title": "KPIエクスプローラ（因果ツリー）",
     "caption": "コアKPIからドライバー・プロセスへたどるKPIツリーの実画面で、ブランド・国名を置換し、数値は公開用の置換値です。",
     "alt": "黒地に金枠のノード「VC absorption」から事業領域とKPIのノードへ点線で枝分かれするツリーと、右の詳細パネル",
     "focus": "45% 55%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/dealer-demo/04-opportunity-lab.jpg",
     "kind": "image",
     "title": "オポチュニティ・ラボ",
     "caption": "点検から成約までのファネルとレバーでシナリオを試算する画面の実画面で、ブランド・国名を置換し、基準値は公開用の置換値です。",
     "alt": "上に大きな7.9%の表示、左に点検→見積→成約の横棒、右に見積率・成約率のスライダーと試算結果",
     "focus": "50% 45%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/dealer-demo/05-dealer-network.jpg",
     "kind": "image",
     "title": "販売店ネットワーク比較",
     "caption": "販売店を地域・規模で比べるネットワーク画面の実画面で、販売店名・地名は架空の表記に、店舗数は公開用の値に置換しています。",
     "alt": "点で描いた球体のネットワーク図、比較指標、地域フィルタ、2販売店の比較表と散布図",
     "focus": "50% 40%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/dealer-demo/06-vc-roadmap.jpg",
     "kind": "image",
     "title": "バリューチェーン・ロードマップ",
     "caption": "吸収率の段階目標と感度シミュレーターをまとめた画面の実画面で、ブランド・国名を置換し、計画値は公開用の置換値です。",
     "alt": "上に67%→70%→78%→約90%の4段のカード、左に72.0%の半円ゲージ、右に3本のスライダー",
     "focus": "50% 40%",
     "tone": "dark",
     "ratio": 0.625
    },
    {
     "src": "assets/works/dealer-demo/08-intro-cockpit.webm",
     "kind": "video",
     "title": "起動イントロ（動画）",
     "caption": "起動時のイントロから週次コックピットが立ち上がるまでの実画面録画で、ブランド・国名を置換し、数値はサンプル値と公開用の置換値です。",
     "alt": "黒地にBRANDのロゴが浮かび、光が走ってコンセプトカーとKPIのコックピットが現れる約8秒の動画",
     "focus": "55% 45%",
     "tone": "dark",
     "ratio": 0.562,
     "poster": "assets/works/dealer-demo/08-intro-cockpit.jpg"
    },
    {
     "src": "assets/works/dealer-demo/09-kpi-explorer.webm",
     "kind": "video",
     "title": "KPIツリーを開く操作（動画）",
     "caption": "KPIツリーのノードを順に開いて因果をたどる操作の実画面録画で、ブランド・国名を置換し、数値は公開用の置換値です。",
     "alt": "ノードをクリックすると点線の枝が伸び、右の詳細パネルが切り替わる約8秒の動画",
     "focus": "45% 55%",
     "tone": "dark",
     "ratio": 0.562,
     "poster": "assets/works/dealer-demo/09-kpi-explorer.jpg"
    },
    {
     "src": "assets/works/dealer-demo/10-opportunity-lab.webm",
     "kind": "video",
     "title": "レバーを動かすシナリオ試算（動画）",
     "caption": "スライダーを動かすとファネルと試算結果が変わるラボ画面の実画面録画で、ブランド・国名を置換し、基準値は公開用の置換値です。",
     "alt": "見積率と成約率のスライダーが右へ動き、棒グラフと成約数の数字が増えていく約7秒の動画",
     "focus": "50% 45%",
     "tone": "dark",
     "ratio": 0.562,
     "poster": "assets/works/dealer-demo/10-opportunity-lab.jpg"
    }
   ],
   "layers": [
    {
     "type": "video",
     "name": "COCKPIT",
     "tag": "実画面・サンプル",
     "src": "assets/works/dealer-demo/08-intro-cockpit.webm",
     "alt": "黒地にBRANDのロゴが浮かび、光が走ってコンセプトカーとKPIのコックピットが現れる約8秒の動画",
     "focus": "55% 45%",
     "tone": "dark",
     "title": "起動イントロ（動画）",
     "ratio": 0.562,
     "poster": "assets/works/dealer-demo/08-intro-cockpit.jpg"
    },
    {
     "type": "image",
     "name": "KPI",
     "tag": "実画面・サンプル",
     "src": "assets/works/dealer-demo/02-core-kpis.jpg",
     "alt": "黒地に7列のKPIカードが並び、各カードに数値と参照値、進捗の細いバー",
     "focus": "50% 45%",
     "tone": "dark",
     "title": "21のコアKPI",
     "ratio": 0.625
    },
    {
     "type": "image",
     "name": "OPPORTUNITY",
     "tag": "実画面・サンプル",
     "src": "assets/works/dealer-demo/04-opportunity-lab.jpg",
     "alt": "上に大きな7.9%の表示、左に点検→見積→成約の横棒、右に見積率・成約率のスライダーと試算結果",
     "focus": "50% 45%",
     "tone": "dark",
     "title": "オポチュニティ・ラボ",
     "ratio": 0.625
    },
    {
     "type": "image",
     "name": "ROADMAP",
     "tag": "実画面・サンプル",
     "src": "assets/works/dealer-demo/06-vc-roadmap.jpg",
     "alt": "上に67%→70%→78%→約90%の4段のカード、左に72.0%の半円ゲージ、右に3本のスライダー",
     "focus": "50% 40%",
     "tone": "dark",
     "title": "バリューチェーン・ロードマップ",
     "ratio": 0.625
    }
   ],
   "no": "21",
   "results": [],
   "links": []
  },
  {
   "id": "condition-ui",
   "label": "コンディション可視化アプリのUI",
   "title": "CONDITION UI",
   "kicker": "UI / UX",
   "industry": "ヘルスケア（法人向けアプリ）",
   "year": "2024–2025",
   "status": "納品済み",
   "tags": [
    "ui",
    "research",
    "cx",
    "visual",
    "f-health"
   ],
   "subtitle": "働く人のコンディションを、天気のように伝える",
   "summary": "従業員のコンディションを可視化するサービスの新機能に向けて、調査の焦点の設定、習慣化の機能の検討、機能マップとコンセプトの整理から、画面デザインの納品までを進めた。コンディションを天気やバブルで表す画面と、案内役のキャラクターを含む。",
   "can": [
    "調査の焦点の設定",
    "習慣化の機能の検討と機能マップ",
    "コンセプトとワイヤーフレーム",
    "画面デザインとデザインルール"
   ],
   "process": [
    "調査の焦点の設定と、習慣化に関する機能の検討・機能マップの作成",
    "コンセプトとトップ画面のワイヤーフレームの整理",
    "パートナーのデザイナーと協働した画面デザインと、デザインルールの納品"
   ],
   "team": [
    "lead",
    "researchd",
    "planner",
    "designer"
   ],
   "note": "パートナー企業の協力会社として参画しました。画面デザインはパートナーのデザイナー、コピーは別のチームが担当しています。製品名・キャラクター名は伏せています。",
   "tape": [
    "WEATHER",
    "HABIT",
    "CHARACTER"
   ],
   "gallery": [
    {
     "src": "assets/works/condition-ui/11-weather-screens.jpg",
     "kind": "image",
     "title": "天気で状態を表すTOP画面",
     "caption": "その日の状態を天気（晴れ・くもり・雨）で表し、背景色と人型のモチーフが変わるTOP画面のデザインカンプ3案で、製品名・機能名は伏せています。",
     "alt": "オレンジ・緑・青の3枚のスマホ画面。横顔のシルエットの中に太陽・雲・雨の天気アイコンがあり、ストレスやエネルギーの割合が並ぶ",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.631
    },
    {
     "src": "assets/works/condition-ui/12-assistant-character.jpg",
     "kind": "image",
     "title": "AIアシスタントのキャラクター案",
     "caption": "状態を天気のように伝えるAIアシスタントのキャラクター案で、表情や天気のバリエーションを並べたデザインの実物です（名称は伏せています）。",
     "alt": "淡い緑の背景に、緑の顔の丸いロボット型キャラクターの大きな正面図と、晴れ・くもり・雨・傘などの小さなバリエーションが並ぶ",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.656
    },
    {
     "src": "assets/works/condition-ui/13-assistant-screens.jpg",
     "kind": "image",
     "title": "キャラクターが話しかける画面",
     "caption": "キャラクターが吹き出しで今日の休憩プランを伝えるTOP画面、展開時の画面、休憩中のタイマー画面のデザインカンプです。",
     "alt": "3枚のスマホ画面。左2枚は人の上半身のシルエットとキャラクターの吹き出し、右は円形タイマーと休憩メニューのカード",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.626
    },
    {
     "src": "assets/works/condition-ui/14-bubble-screens.jpg",
     "kind": "image",
     "title": "バブル表現の別案",
     "caption": "ストレスやエネルギー残量の割合を大小の泡で表したTOP画面の別案3パターンのデザインカンプで、機能名は伏せています。",
     "alt": "3枚のスマホ画面。青・赤・黄色の大小の泡に割合が書かれ、右側に天気を浮かべた横顔のシルエットが入る",
     "focus": "50% 45%",
     "tone": "light",
     "ratio": 0.551
    },
    {
     "src": "assets/works/condition-ui/15-design-tokens.jpg",
     "kind": "image",
     "title": "カラー・フォント・天気アイコンの定義",
     "caption": "UIのカラーパレット、和文・欧文フォント、天気アイコンをまとめたデザイン定義シートの実物です。",
     "alt": "色見本の四角と RGB 値が2段に並び、その下にフォント見本と9種類の天気アイコンが並ぶシート",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.569
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "WEATHER",
     "tag": "UIデザイン",
     "src": "assets/works/condition-ui/11-weather-screens.jpg",
     "alt": "オレンジ・緑・青の3枚のスマホ画面。横顔のシルエットの中に太陽・雲・雨の天気アイコンがあり、ストレスやエネルギーの割合が並ぶ",
     "focus": "50% 45%",
     "tone": "light",
     "title": "天気で状態を表すTOP画面",
     "ratio": 0.631
    },
    {
     "type": "image",
     "name": "CHARACTER",
     "tag": "UIデザイン",
     "src": "assets/works/condition-ui/12-assistant-character.jpg",
     "alt": "淡い緑の背景に、緑の顔の丸いロボット型キャラクターの大きな正面図と、晴れ・くもり・雨・傘などの小さなバリエーションが並ぶ",
     "focus": "50% 45%",
     "tone": "light",
     "title": "AIアシスタントのキャラクター案",
     "ratio": 0.656
    },
    {
     "type": "image",
     "name": "BUBBLE",
     "tag": "UIデザイン",
     "src": "assets/works/condition-ui/14-bubble-screens.jpg",
     "alt": "3枚のスマホ画面。青・赤・黄色の大小の泡に割合が書かれ、右側に天気を浮かべた横顔のシルエットが入る",
     "focus": "50% 45%",
     "tone": "light",
     "title": "バブル表現の別案",
     "ratio": 0.551
    },
    {
     "type": "image",
     "name": "TOKENS",
     "tag": "デザインルール",
     "src": "assets/works/condition-ui/15-design-tokens.jpg",
     "alt": "色見本の四角と RGB 値が2段に並び、その下にフォント見本と9種類の天気アイコンが並ぶシート",
     "focus": "50% 40%",
     "tone": "light",
     "title": "カラー・フォント・天気アイコンの定義",
     "ratio": 0.569
    }
   ],
   "no": "22",
   "results": [],
   "links": []
  },
  {
   "id": "taste-learn",
   "label": "嗜好品のサブスクと体験の実証",
   "title": "TASTE & LEARN",
   "kicker": "SUBSCRIPTION / EXPERIENCE",
   "industry": "消費財（嗜好品）",
   "year": "2024–2025",
   "status": "実証の設計・運営と、続く調査",
   "tags": [
    "biz",
    "cx",
    "ws",
    "research",
    "loyalty",
    "f-goods"
   ],
   "subtitle": "お酒を届けるだけでなく、詳しくなる体験を月額で",
   "summary": "嗜好品の会社の新規事業チームとともに、お酒と、詳しくなるための体験（セミナー）・教材・コミュニティを月額で届けるサブスクリプションを検討した。体感したあとに理由を知ると、もっと知りたくなるという仮説から、飲み比べと料理とのペアリングを組み合わせたセミナーを設計し、教材と台本を作り、専門店と組んで運営した。参加者の事前・事後の変化を調べ、続く調査も受託した。",
   "can": [
    "サブスクリプションの事業モデルの設計",
    "関与の段階と、目的ごとの引き上げ方の整理",
    "セミナーとペアリングの体験の設計",
    "教材と台本の制作、当日の運営",
    "専門店との実証の段取りと、事前・事後の調査"
   ],
   "process": [
    "関与の段階と、目的ごとの引き上げのきっかけを整理",
    "体感 → 知識 → 探求の順でセミナーとペアリングを設計し、教材と台本を制作",
    "専門店と組んだ実証の運営と、事前・事後のアンケートによる変化の測定、続く調査"
   ],
   "team": [
    "lead",
    "planner",
    "researchd",
    "pm"
   ],
   "note": "新規事業チームとともに進めた実証です。社名・店名・参加者の情報は伏せています。図は考え方を示す模式図で、数値は架空です。",
   "tape": [
    "TASTE",
    "LEARN",
    "PAIRING",
    "SUBSCRIPTION"
   ],
   "gallery": [
    {
     "src": "assets/works/taste-learn/01-experience.jpg",
     "kind": "image",
     "title": "体感 → 知識 → 探求",
     "caption": "飲んで感じた印象に理由の説明が重なると次の探求が始まる、というセミナーの設計の軸にした考え方（模式図）",
     "alt": "体感・知識・次の探求の3列に、熟成・産地・スタイルの3つの例が並ぶ図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/taste-learn/02-ladder.jpg",
     "kind": "image",
     "title": "関与の段階と、支出の割合",
     "caption": "関与を16段階に分け、段階ごとの心理・行動と、お酒にかける支出の割合を仮説として置いた図（模式図・数値は架空）",
     "alt": "16段のはしごと、段階ごとの支出の割合の横棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/taste-learn/03-map.jpg",
     "kind": "image",
     "title": "習得度×目的のマップ",
     "caption": "詳しくなりたい目的を5つに分け、習得度ごとの行動と、次の段階へ引き上げるきっかけを整理した図（模式図）",
     "alt": "5列×3段の表と、最下段に引き上げのきっかけの行がある図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/taste-learn/04-pilot.jpg",
     "kind": "image",
     "title": "月額の会員制と、実証の設計",
     "caption": "お酒の定期便にセミナー・教材・コミュニティを組み合わせる事業の形と、実証の流れ、事前と事後の変化（模式図・数値は架空）",
     "alt": "事業の形の図、実証の6つの工程、事前と事後を比べた点の図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "LOOP",
     "tag": "模式図",
     "src": "assets/works/taste-learn/01-experience.jpg",
     "alt": "体感・知識・次の探求の3列に、熟成・産地・スタイルの3つの例が並ぶ図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "体感 → 知識 → 探求",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "LADDER",
     "tag": "模式図",
     "src": "assets/works/taste-learn/02-ladder.jpg",
     "alt": "16段のはしごと、段階ごとの支出の割合の横棒グラフ",
     "focus": "50% 40%",
     "tone": "light",
     "title": "関与の段階と、支出の割合",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "MAP",
     "tag": "模式図",
     "src": "assets/works/taste-learn/03-map.jpg",
     "alt": "5列×3段の表と、最下段に引き上げのきっかけの行がある図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "習得度×目的のマップ",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "PILOT",
     "tag": "模式図",
     "src": "assets/works/taste-learn/04-pilot.jpg",
     "alt": "事業の形の図、実証の6つの工程、事前と事後を比べた点の図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "月額の会員制と、実証の設計",
     "ratio": 0.666
    }
   ],
   "no": "23",
   "results": [],
   "links": []
  },
  {
   "id": "reader-site",
   "label": "雑誌の公式サイトのリニューアル",
   "title": "REASON TO VISIT",
   "kicker": "SITE RENEWAL / UX",
   "industry": "出版",
   "year": "2023–2024",
   "status": "調査・企画から公開まで",
   "tags": [
    "research",
    "ui",
    "web",
    "media",
    "kpi",
    "f-media"
   ],
   "subtitle": "見た目を新しくするだけでなく、読者が公式サイトを「見る理由」から作り直す",
   "summary": "出版社の雑誌の公式サイトと、新人作家を募るサイトのリニューアルを、読者の調査から企画、デザイン、CMSとサーバーの構築、公開まで進めた。調査では、公式サイトを見ない読者の多くが「特に見たいものがない」と答えていた。そこで、作り手と話しながら作品を選べる市場のようなサイトを掲げ、作品の魅力が一目で伝わる特集ページ、作家の声に触れられる導線、情報の多さに軽重をつけた画面を設計し、試し読みは自社のアプリへつないだ。公開後の更新は、社内の担当者がCMSで行う。作品ごとの特設サイトも手がけた。",
   "can": [
    "読者の調査から、公式サイトを「見る理由」を見つける",
    "コンセプトと情報設計（サイトマップ・ページの一覧・ワイヤーフレーム）",
    "情報の多い画面に軽重をつけるUIとデザインのディレクション",
    "CMSの要件定義と構築、既存のコンテンツの移行",
    "サーバーの要件定義（アクセスの予測・セキュリティ・バックアップ）と、運用の引き継ぎ",
    "作品ごとの特設サイトの企画と制作"
   ],
   "results": [
    "利用金額・滞在時間・流入数・再訪率などの指標が増加",
    "読みやすさとページビューが向上",
    "CMSの導入で、社内の運用の工数を削減"
   ],
   "process": [
    "インターネット調査で読者の利用と不満を調べ、「見る理由」をつくるコンセプトを提案",
    "サイトマップとページの一覧を決め、主要ページ、量産ページの順にワイヤーフレームとデザインを制作",
    "CMSとサーバーの要件定義・構築、既存のコンテンツの移行、手引きと研修を経て、2つのサイトを公開"
   ],
   "team": [
    "lead",
    "researchd",
    "planner",
    "prodd",
    "designer",
    "sysd"
   ],
   "note": "パートナーのクリエイティブ・エージェンシーのチームとして、調査・企画とディレクションを担当しました。社名・誌名・作品名は伏せています。図は考え方を示す模式図で、実際の画面や作品の絵は使っていません。数値は架空です。",
   "tape": [
    "REASON TO VISIT",
    "READERS",
    "MARKET",
    "CMS"
   ],
   "gallery": [
    {
     "src": "assets/works/reader-site/01-readers.jpg",
     "kind": "image",
     "title": "公式サイトを「見ない理由」",
     "caption": "雑誌の読者への調査の流れと、公式サイトを使う理由・使わない理由、読者の声から決めた3つの設計の方針（模式図・数値は架空）",
     "alt": "調査の流れの3つの箱と、理由の横棒グラフ、読者の声と設計の方針を矢印でつないだ図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/reader-site/02-concept.jpg",
     "kind": "image",
     "title": "棚から、作り手と話せる市場へ",
     "caption": "同じ大きさで並べる「棚」から、作品ごとに軽重をつけて作り手の声と一緒に見せる「市場」への転換と、公式サイトを起点に紙の雑誌・単行本・自社のアプリへ送る流れ（模式図）",
     "alt": "左に棚と市場の配置の比較、右に公式サイトへ入ってくる流れと出ていく流れの図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/reader-site/03-sitemap.jpg",
     "kind": "image",
     "title": "2つのサイトの情報設計",
     "caption": "公式サイトと新人を募るサイトのページを、ページごとにデザインする主要ページと、ひな形から展開する量産ページに分けた構成。作品には3つの入口からたどり着ける（模式図）",
     "alt": "左に公式サイトのページの木構造、右に新人を募るサイトの構成とデザインの進め方",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/reader-site/04-build.jpg",
     "kind": "image",
     "title": "デザイン・CMS・サーバーを並行して",
     "caption": "デザイン・CMS・サーバーの3つの領域を並行させた約6か月の工程と、公開後の更新の流れ、公開後に見た指標（模式図）",
     "alt": "3色の帯の工程表と公開の節目の線、更新の流れの4つの箱、指標の4つの札",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "READERS",
     "tag": "模式図",
     "src": "assets/works/reader-site/01-readers.jpg",
     "alt": "調査の流れの3つの箱と、理由の横棒グラフ、読者の声と設計の方針を矢印でつないだ図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "公式サイトを「見ない理由」",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "CONCEPT",
     "tag": "模式図",
     "src": "assets/works/reader-site/02-concept.jpg",
     "alt": "左に棚と市場の配置の比較、右に公式サイトへ入ってくる流れと出ていく流れの図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "棚から、作り手と話せる市場へ",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "SITEMAP",
     "tag": "模式図",
     "src": "assets/works/reader-site/03-sitemap.jpg",
     "alt": "左に公式サイトのページの木構造、右に新人を募るサイトの構成とデザインの進め方",
     "focus": "50% 40%",
     "tone": "light",
     "title": "2つのサイトの情報設計",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "BUILD",
     "tag": "模式図",
     "src": "assets/works/reader-site/04-build.jpg",
     "alt": "3色の帯の工程表と公開の節目の線、更新の流れの4つの箱、指標の4つの札",
     "focus": "50% 40%",
     "tone": "light",
     "title": "デザイン・CMS・サーバーを並行して",
     "ratio": 0.666
    }
   ],
   "no": "24",
   "links": []
  },
  {
   "id": "beauty-app",
   "label": "化粧品の公式アプリのフルリニューアル",
   "title": "APP RENEWAL",
   "kicker": "APP RENEWAL / UI・UX",
   "industry": "化粧品",
   "year": "2022–2024",
   "status": "要件定義から公開まで（制作会社のチームとして参画）",
   "tags": [
    "ui",
    "web",
    "cx",
    "omni",
    "f-beauty"
   ],
   "subtitle": "売上の多くを占めるアプリを、使い心地を崩さずに作り直す",
   "summary": "化粧品の会社の公式アプリのフルリニューアルを、制作会社のチームとして担当した。売上の多くをアプリが占めるため、買う・続けるための操作は変えないことを条件に、UI・UXの観点から画面と機能の構造を設計し直した。要件定義から、画面の設計とデザインなどフロントの制作全般を受け持ち、アプリの開発会社と連携して公開まで進めた。あわせて、販売の施策や店舗とつなぐ取り組みに合わせた画面の制作を、年間を通して担当した。",
   "can": [
    "売上を支えるアプリの、使い心地を崩さないリニューアルの設計",
    "UI・UXの観点からの画面と機能の構造設計",
    "要件定義と、画面の一覧・遷移図・仕様書",
    "フロントの制作全般（画面の設計・デザイン・部品）",
    "アプリの開発会社との仕様のすり合わせと、公開までの進行",
    "販売の施策や、店舗と共通の会員証に合わせた画面の制作"
   ],
   "process": [
    "いまの使われ方と売上につながる流れを洗い出し、変えない所と作り直す所を決める",
    "要件定義と、画面の構造・遷移の設計。主要な画面からデザインし、ひな形と部品にする",
    "アプリの開発会社と文書で仕様をそろえ、表示を確かめて公開。施策に合わせた画面の制作も続ける"
   ],
   "team": [
    "lead",
    "planner",
    "prodd",
    "designer",
    "sysd"
   ],
   "note": "制作会社のチームの一員として参画し、アプリの開発は開発会社が担当しました。社名・ブランド名・アプリ名は伏せています。図は構成と考え方を示す模式図で、実際の画面ではありません。数値は架空です。",
   "tape": [
    "KEEP",
    "REBUILD",
    "APP",
    "UX"
   ],
   "gallery": [
    {
     "src": "assets/works/beauty-app/01-keep.jpg",
     "kind": "image",
     "title": "変えないもの・作り直すもの",
     "caption": "アプリの中の流れのうち、買う・続ける操作は変えず、見せ方と探し方を作り直すと決めた範囲と、売上への近さと変える量の関係（模式図・数値は架空）",
     "alt": "6つの段階の流れの箱と、変えないもの・作り直すものの表、売上への近さと変える量の散布図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/beauty-app/02-structure.jpg",
     "kind": "image",
     "title": "5つのタブと、ひな形で増やす画面",
     "caption": "下のタブの数と並びは変えずに、ひとつずつ設計する主要な画面と、ひな形から展開する画面に分けた構成と、主要な画面の模式（模式図）",
     "alt": "左に5つのタブから枝分かれする画面の木構造、右に3台のスマートフォンの画面の模式",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/beauty-app/03-build.jpg",
     "kind": "image",
     "title": "要件から画面へ、開発会社とつなぐ",
     "caption": "事業の担当・制作チーム・アプリの開発会社の役割と受け渡しの文書、アプリと裏側でつながる仕組み（模式図）",
     "alt": "3段の役割の表と受け渡しの矢印、中央のアプリと4つの仕組みをつなぐ図、5つの文書の一覧",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/beauty-app/04-operate.jpg",
     "kind": "image",
     "title": "日々の施策の画面と、フルリニューアル",
     "caption": "年間を通した施策の画面づくりと機能の改修、フルリニューアルの工程を並べた約3年の流れと、店舗とつなぐ会員証の考え方（模式図・数値は架空）",
     "alt": "3段の工程表、施策の画面を回す4つの箱、アプリと店舗を3本の矢印でつないだ図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "KEEP",
     "tag": "模式図",
     "src": "assets/works/beauty-app/01-keep.jpg",
     "alt": "6つの段階の流れの箱と、変えないもの・作り直すものの表、売上への近さと変える量の散布図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "変えないもの・作り直すもの",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "STRUCTURE",
     "tag": "模式図",
     "src": "assets/works/beauty-app/02-structure.jpg",
     "alt": "左に5つのタブから枝分かれする画面の木構造、右に3台のスマートフォンの画面の模式",
     "focus": "50% 40%",
     "tone": "light",
     "title": "5つのタブと、ひな形で増やす画面",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "BUILD",
     "tag": "模式図",
     "src": "assets/works/beauty-app/03-build.jpg",
     "alt": "3段の役割の表と受け渡しの矢印、中央のアプリと4つの仕組みをつなぐ図、5つの文書の一覧",
     "focus": "50% 40%",
     "tone": "light",
     "title": "要件から画面へ、開発会社とつなぐ",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "OPERATE",
     "tag": "模式図",
     "src": "assets/works/beauty-app/04-operate.jpg",
     "alt": "3段の工程表、施策の画面を回す4つの箱、アプリと店舗を3本の矢印でつないだ図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "日々の施策の画面と、フルリニューアル",
     "ratio": 0.666
    }
   ],
   "no": "25",
   "results": [],
   "links": []
  },
  {
   "id": "beauty-ui",
   "label": "AI診断の画面設計（アプリと店頭）",
   "title": "AI DIAGNOSIS UI",
   "kicker": "UI / UX DIRECTION",
   "industry": "化粧品",
   "year": "2020–2021",
   "status": "企画・デザインディレクション（公開済み）",
   "tags": [
    "ui",
    "ai",
    "web",
    "cx",
    "visual",
    "f-beauty"
   ],
   "subtitle": "店頭の鏡型の診断機と、アプリの2つの診断の画面を、使う場面と相手に合わせて設計する",
   "summary": "化粧品の会社のAIを使った診断について、店頭に置く鏡型の診断機の画面と、アプリのメイクの診断・肌の診断の画面の企画とデザインのディレクションを行った。鏡に映る人の上でも読めること、店頭で顔が大写しのまま残らないこと、男性にも開いたトーンにすることなど、使われる場面と相手からデザインの条件を決め、協力会社のデザイナーと画面を作り、HTMLのひな形にして開発会社へ渡した。",
   "can": [
    "使う場面と相手から、デザインの条件を決める",
    "トーンの方向の比較と選定",
    "診断の流れ（問診・撮影・分析・結果・提案）の設計",
    "結果の画面のひな形化と量産",
    "デザイナー・開発会社との制作の進行"
   ],
   "results": [
    "想定を超える診断数を記録し、SNSでも話題に"
   ],
   "process": [
    "使われる場面と相手から、鏡型の画面とアプリのデザインの条件を整理",
    "トーンの方向を4つ並べて選び、画面の流れと優先度を決めて制作",
    "結果の画面をひな形にして量産し、HTMLのひな形にして開発会社へ引き渡し"
   ],
   "team": [
    "lead",
    "planner",
    "prodd",
    "designer"
   ],
   "note": "協力会社のデザイナーと制作し、実装は開発会社が担当しました。社名・ブランド名は伏せています。画面の図は構成を示す模式図で、実際のデザインではありません。",
   "tape": [
    "MIRROR",
    "APP",
    "TONE",
    "FLOW"
   ],
   "gallery": [
    {
     "src": "assets/works/beauty-ui/01-mirror.jpg",
     "kind": "image",
     "title": "鏡に映る人の上でも読める画面",
     "caption": "店頭の鏡型の画面で、色の濃さが落ちることと映り込みを前提に、色を絞り細い線で画面を成り立たせ、顔の表示をぼかす設計（模式図）",
     "alt": "色見本の比較、2つの鏡型の画面の比較、顔のぼかしの操作の3段の図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/beauty-ui/02-directions.jpg",
     "kind": "image",
     "title": "4つのトーンの方向",
     "caption": "男女どちらにも開くために、未来感と今のトーンとの連続性で4つの方向を並べて選んだ図と、結果の画面のイラストの方向（模式図）",
     "alt": "2軸のマップに4つの方向のカードが並び、右にイラストの3つの方向",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/beauty-ui/03-flows.jpg",
     "kind": "image",
     "title": "2つの診断の画面の流れ",
     "caption": "メイクの診断と肌の診断の画面の流れと優先度、結果の詳細を1枚のひな形から派生させる作り方（模式図）",
     "alt": "2段に並ぶスマートフォンの画面の模式と矢印、10枚のカードの格子",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/beauty-ui/04-schedule.jpg",
     "kind": "image",
     "title": "約10週の進め方",
     "caption": "トーンの策定、画面の設計、優先度ごとの画面、HTMLのひな形の順に進めた工程表（模式図）",
     "alt": "3つのグループの工程を色分けしたガントチャート",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "MIRROR",
     "tag": "模式図",
     "src": "assets/works/beauty-ui/01-mirror.jpg",
     "alt": "色見本の比較、2つの鏡型の画面の比較、顔のぼかしの操作の3段の図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "鏡に映る人の上でも読める画面",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "TONE",
     "tag": "模式図",
     "src": "assets/works/beauty-ui/02-directions.jpg",
     "alt": "2軸のマップに4つの方向のカードが並び、右にイラストの3つの方向",
     "focus": "50% 40%",
     "tone": "light",
     "title": "4つのトーンの方向",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "FLOW",
     "tag": "模式図",
     "src": "assets/works/beauty-ui/03-flows.jpg",
     "alt": "2段に並ぶスマートフォンの画面の模式と矢印、10枚のカードの格子",
     "focus": "50% 40%",
     "tone": "light",
     "title": "2つの診断の画面の流れ",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "SCHEDULE",
     "tag": "模式図",
     "src": "assets/works/beauty-ui/04-schedule.jpg",
     "alt": "3つのグループの工程を色分けしたガントチャート",
     "focus": "50% 40%",
     "tone": "light",
     "title": "約10週の進め方",
     "ratio": 0.666
    }
   ],
   "no": "26",
   "links": []
  },
  {
   "id": "music-hall",
   "label": "音楽ホールの開館に向けた全体の企画",
   "title": "HALL OPENING",
   "kicker": "OPENING PLANNING / BRAND",
   "industry": "自動車販売（地域ディーラー）",
   "year": "2021",
   "status": "開館前の企画（広告会社のチームとして参画）",
   "tags": [
    "brand",
    "web",
    "sns",
    "pr",
    "cx",
    "biz",
    "f-dealer"
   ],
   "subtitle": "名前を決めるところから、開館の日の告知まで",
   "summary": "地域の自動車販売会社が建てる音楽ホールについて、開館に向けた企画を、広告会社のチームとして担当した。ホールの名前の検討から、ロゴの要件と制作、公式サイトの要件定義と制作、SNSの運用の方針と立ち上げ、PRツールの要件と紙の制作物、現場の運営の要件、開館のイベントと出演の検討、プレスリリースと開館の告知までを、ひとつの考え方でつないだ。",
   "can": [
    "ホールの名前とロゴの検討",
    "公式サイトの要件定義と制作",
    "SNSの運用の方針と、アカウントの立ち上げ",
    "PRツールの要件と紙の制作物",
    "現場の運営（受付・案内・貸し出し）の要件づくり",
    "開館のイベントと出演の検討、プレスリリースと告知"
   ],
   "process": [
    "ホールの役割と、地域の人・音楽をする人にとっての意味を言葉にし、名前とロゴの方針を決める",
    "公式サイト・SNS・PRツール・紙の制作物を、同じ考え方で要件定義して制作する",
    "現場の運営の要件、開館のイベント、プレスリリースと告知を、開館の日から逆算して準備する"
   ],
   "team": [
    "lead",
    "planner",
    "prodd",
    "designer",
    "sns",
    "visual"
   ],
   "note": "広告会社のチームの一員として参画しました。施設名・社名・地名・出演者は伏せています。SNSは方針づくりと開設までを担当し、運用は含みません。図は考え方を示す模式図で、実際のロゴやデザインではありません。",
   "tape": [
    "NAME",
    "LOGO",
    "WEB",
    "SNS",
    "OPENING"
   ],
   "gallery": [
    {
     "src": "assets/works/music-hall/01-naming.jpg",
     "kind": "image",
     "title": "名前を決め、どこで使っても崩れないロゴに",
     "caption": "ホールの役割から名前の方向を決め、候補を広げて物差しで絞った流れと、使う場面から決めたロゴの要件（模式図・数値は架空）",
     "alt": "役割と方向の箱、候補の数の横棒、最後の3案の比較表、ロゴを使う場面と形の展開の模式",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/music-hall/02-touchpoints.jpg",
     "kind": "image",
     "title": "開館までの接点を、ひとつの考え方で",
     "caption": "公式サイト・SNS・紙とPR・現地の4つの接点を、名前の発表から開館のあとまでの4つの時期に並べた地図（模式図）",
     "alt": "4行4列の表と、名前の発表と開館の節目の線",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/music-hall/03-web-sns.jpg",
     "kind": "image",
     "title": "公式サイトの構成と、SNSの立ち上げ",
     "caption": "聴きに来る人と借りたい人の2つの入口を持つ公式サイトの構成と、SNSの役割・決めたこと・開設までの手順（模式図）",
     "alt": "左に公式サイトのページの木構造と2つの入口の矢印、右に3つのアカウントの役割と決めたことの表、開設までの4つの箱",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/music-hall/04-backward.jpg",
     "kind": "image",
     "title": "開館の日から逆算した準備",
     "caption": "名前・ロゴから現場の運営の要件までを開館の日から逆算して並べた工程と、来場の流れに沿った運営の要件（模式図・数値は架空）",
     "alt": "7段の工程表と開館の線、来場の流れの5つの箱",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "NAME",
     "tag": "模式図",
     "src": "assets/works/music-hall/01-naming.jpg",
     "alt": "役割と方向の箱、候補の数の横棒、最後の3案の比較表、ロゴを使う場面と形の展開の模式",
     "focus": "50% 40%",
     "tone": "light",
     "title": "名前を決め、どこで使っても崩れないロゴに",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "TOUCHPOINT",
     "tag": "模式図",
     "src": "assets/works/music-hall/02-touchpoints.jpg",
     "alt": "4行4列の表と、名前の発表と開館の節目の線",
     "focus": "50% 40%",
     "tone": "light",
     "title": "開館までの接点を、ひとつの考え方で",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "WEB / SNS",
     "tag": "模式図",
     "src": "assets/works/music-hall/03-web-sns.jpg",
     "alt": "左に公式サイトのページの木構造と2つの入口の矢印、右に3つのアカウントの役割と決めたことの表、開設までの4つの箱",
     "focus": "50% 40%",
     "tone": "light",
     "title": "公式サイトの構成と、SNSの立ち上げ",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "COUNTDOWN",
     "tag": "模式図",
     "src": "assets/works/music-hall/04-backward.jpg",
     "alt": "7段の工程表と開館の線、来場の流れの5つの箱",
     "focus": "50% 40%",
     "tone": "light",
     "title": "開館の日から逆算した準備",
     "ratio": 0.666
    }
   ],
   "no": "27",
   "results": [],
   "links": []
  },
  {
   "id": "saas-site",
   "label": "業務システムの企業サイトと製品サイトの刷新",
   "title": "SITE RESTRUCTURE",
   "kicker": "CORPORATE SITE / IA",
   "industry": "SaaS",
   "year": "2020–2021",
   "status": "要件定義から公開まで",
   "tags": [
    "web",
    "ui",
    "kpi",
    "brand",
    "video",
    "f-saas"
   ],
   "subtitle": "300を超えるページを、検討する人の動線から組み直す",
   "summary": "業務システムを提供する会社の、企業サイトと製品サイトの3つのサイトをまとめてリニューアルした。企画と設計を含む要件定義から入り、300ページを超えるサイトの構造を、アクセス解析をもとに組み直して、検討する人の動線を最優先にした構造にした。検索で積み上げてきた評価を失わないように移行を設計し、サーバーの移行とCMSのカスタマイズまで担当。製品のパンフレットと紹介の映像も、同じブランドの方針でそろえて制作した。",
   "can": [
    "アクセス解析にもとづくサイト構造の組み直し",
    "検討から問い合わせまでの動線の設計",
    "検索の評価を引き継ぐ移行の設計（URLの対応・転送）",
    "CMSのカスタマイズとサーバーの移行",
    "3つのサイトのデザインのルールの統一",
    "製品のパンフレットと紹介の映像の制作"
   ],
   "results": [
    "主要なキーワードで検索1位",
    "大規模なサイトを半年足らずでリニューアル"
   ],
   "process": [
    "アクセス解析で、ページごとの役割と使われ方を洗い出し、残す・まとめる・なくすを決める",
    "検討する人の動線を軸に、3つのサイトの構造とページの型を設計し、デザインのルールをそろえる",
    "URLの対応表と転送、CMSのカスタマイズ、サーバーの移行を経て公開。パンフレットと映像も同じ方針で制作"
   ],
   "team": [
    "lead",
    "analyst",
    "prodd",
    "designer",
    "sysd",
    "eng",
    "visual"
   ],
   "note": "社名・製品名は伏せています。図は構成と考え方を示す模式図で、実際の画面ではありません。数値は架空です。",
   "tape": [
    "300+ PAGES",
    "FLOW",
    "SEARCH",
    "CMS"
   ],
   "gallery": [
    {
     "src": "assets/works/saas-site/01-inventory.jpg",
     "kind": "image",
     "title": "300を超えるページを、使われ方から組み直す",
     "caption": "ページごとの訪問の数と問い合わせへのつながりから、残す・まとめる・なくすを決めた考え方と、階層を5段から3段にした構造（模式図・数値は架空）",
     "alt": "320ページの散布図と判断の境目の点線、ページ数の帯グラフ、5段と3段の木構造",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/saas-site/02-flow.jpg",
     "kind": "image",
     "title": "検討する人の動線を、いちばんに",
     "caption": "課題に気づいてから相談するまでの5つの段階に割り当てたページの役割と、3つのサイトの行き来（模式図）",
     "alt": "5つの段階の見出しと各段階のページの箱、次の一歩の帯、3つのサイトの枠",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/saas-site/03-migration.jpg",
     "kind": "image",
     "title": "検索の評価を引き継ぐ移行",
     "caption": "古いページと新しいページの4つの対応のさせ方、公開の前後の検索からの訪問の考え方、サーバーの移行とCMSのカスタマイズ（模式図・数値は架空）",
     "alt": "古いURLと新しいURLを矢印でつないだ4つの型、公開をはさんだ折れ線グラフ、サーバーの移行の図",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/saas-site/04-system.jpg",
     "kind": "image",
     "title": "3つのサイトと、パンフレット・映像をひとつの方針で",
     "caption": "色・文字・部品の共通のルールと、それを当てた3つのサイト・パンフレット・映像の構成、半年足らずの工程（模式図）",
     "alt": "色の見本と文字の大きさの段階、3つのブラウザの画面の模式、パンフレットの見開きと映像の6コマ、工程表",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "INVENTORY",
     "tag": "模式図",
     "src": "assets/works/saas-site/01-inventory.jpg",
     "alt": "320ページの散布図と判断の境目の点線、ページ数の帯グラフ、5段と3段の木構造",
     "focus": "50% 40%",
     "tone": "light",
     "title": "300を超えるページを、使われ方から組み直す",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "FLOW",
     "tag": "模式図",
     "src": "assets/works/saas-site/02-flow.jpg",
     "alt": "5つの段階の見出しと各段階のページの箱、次の一歩の帯、3つのサイトの枠",
     "focus": "50% 40%",
     "tone": "light",
     "title": "検討する人の動線を、いちばんに",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "MIGRATION",
     "tag": "模式図",
     "src": "assets/works/saas-site/03-migration.jpg",
     "alt": "古いURLと新しいURLを矢印でつないだ4つの型、公開をはさんだ折れ線グラフ、サーバーの移行の図",
     "focus": "50% 40%",
     "tone": "light",
     "title": "検索の評価を引き継ぐ移行",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "SYSTEM",
     "tag": "模式図",
     "src": "assets/works/saas-site/04-system.jpg",
     "alt": "色の見本と文字の大きさの段階、3つのブラウザの画面の模式、パンフレットの見開きと映像の6コマ、工程表",
     "focus": "50% 40%",
     "tone": "light",
     "title": "3つのサイトと、パンフレット・映像をひとつの方針で",
     "ratio": 0.666
    }
   ],
   "no": "28",
   "links": []
  },
  {
   "id": "bank-brand",
   "label": "銀行の新ブランドの立ち上げ",
   "title": "NEW BANK BRAND",
   "kicker": "BRAND LAUNCH",
   "industry": "金融（銀行）",
   "year": "2020",
   "status": "ローンチ・方針策定",
   "tags": [
    "brand",
    "mkt",
    "kpi",
    "stats",
    "ads",
    "web",
    "pr",
    "f-fin"
   ],
   "subtitle": "名前を決めるところから、広告を「純増」で評価するところまで",
   "summary": "銀行の新しいブランドの立ち上げで、ビジョン、名称、クリエイティブの方針、メディアの予算配分、KPIを含むローンチのコミュニケーションを立案し、名称・ロゴ・サイト・CMS・アプリのディレクションを行った。広告の効果は、ラストクリックではなく純増（リフト）で測る評価の考え方と運用を提案した。",
   "can": [
    "ローンチのコミュニケーション全体の立案",
    "名称・ロゴ・サイト・アプリのディレクション",
    "メディアの予算配分とKPIの設計",
    "純増（リフト）で測る効果測定",
    "差分の差分法・合成コントロールなどの因果推論"
   ],
   "results": [
    "PRとデジタル広告を中心にコミュニケーションを行い、目標の口座開設数を大きく上回った"
   ],
   "process": [
    "ビジョン・名称・クリエイティブ方針・予算配分・KPIを含むローンチ計画",
    "名称・ロゴ・サイト・CMS・アプリのディレクション",
    "ラストクリック評価の限界と、純増で測る効果測定・レポートの設計"
   ],
   "team": [
    "lead",
    "mktc",
    "planner",
    "prodd",
    "ads",
    "stat"
   ],
   "note": "広告会社のチームとともに進めました。銀行名・ブランド名・ツール名は伏せています。因果推論の図は手法を示す模式図で、数値は架空です。",
   "tape": [
    "NAME",
    "LAUNCH",
    "FUNNEL",
    "LIFT"
   ],
   "gallery": [
    {
     "src": "assets/works/bank-brand/30-causal.jpg",
     "kind": "image",
     "title": "広告の純増を測る因果推論",
     "caption": "合成コントロールで「広告を出さなかった場合」をつくって差を純増として推定し、個人単位では傾向スコアで比べられる状態を担保する方法（模式図・数値はすべて架空）",
     "alt": "処置群と合成コントロールの推移と純増の網掛け、傾向スコアの分布、共変量バランスのラブプロット",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.666
    },
    {
     "src": "assets/works/bank-brand/11-funnel-bowtie.jpg",
     "kind": "image",
     "title": "認知から優良顧客化までのファネル",
     "caption": "認知・態度変容・口座開設・利用促進・優良顧客化を一気通貫でデータ管理する考え方を、蝶ネクタイ型のファネルで示した提案書の実ページです。",
     "alt": "口座開設を中心に左右へ広がる紺色の蝶ネクタイ型の図と、5段階の枠、下でつながるデータ基盤のアイコン",
     "focus": "50% 55%",
     "tone": "light",
     "ratio": 0.693
    },
    {
     "src": "assets/works/bank-brand/12-last-click.jpg",
     "kind": "image",
     "title": "ラストクリック評価の問題点",
     "caption": "バナー接触から検索・申し込みまでの動きを並べ、最後のクリックだけを評価すると需要喚起が見落とされることを図解した提案書の実ページです。",
     "alt": "スマホのアイコンが日付順に並び、オレンジと青の吹き出しで「ここだけを評価すること」「評価されない」と示す図",
     "focus": "55% 55%",
     "tone": "light",
     "ratio": 0.693
    },
    {
     "src": "assets/works/bank-brand/13-lift-premise.jpg",
     "kind": "image",
     "title": "広告効果を純増で見る前提",
     "caption": "広告接触者の数だけ、単純な接触・非接触の比較、同じ属性内での比較の3つを並べ、偏りを除いた純増で効果を見るべき理由を示した提案書の実ページです。",
     "alt": "3列の比較。左2列はバツ印のついた棒グラフ、右列は同じ属性の中で接触者と非接触者を比べる棒グラフ",
     "focus": "50% 60%",
     "tone": "light",
     "ratio": 0.693
    },
    {
     "src": "assets/works/bank-brand/14-lift-views.jpg",
     "kind": "image",
     "title": "純増リフトで見えること",
     "caption": "配信設計を工夫することで、全体・配信セグメント別・訴求別に広告の純増効果を検証できることを示した提案書の実ページです（グラフは説明用の例示）。",
     "alt": "3列の横棒グラフ。TestとControlの差を矢印で示し、全体・セグメント別・訴求別のリフトを比べる",
     "focus": "50% 60%",
     "tone": "light",
     "ratio": 0.693
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "CAUSAL",
     "tag": "模式図",
     "src": "assets/works/bank-brand/30-causal.jpg",
     "alt": "処置群と合成コントロールの推移と純増の網掛け、傾向スコアの分布、共変量バランスのラブプロット",
     "focus": "50% 40%",
     "tone": "light",
     "title": "広告の純増を測る因果推論",
     "ratio": 0.666
    },
    {
     "type": "image",
     "name": "FUNNEL",
     "tag": "資料",
     "src": "assets/works/bank-brand/11-funnel-bowtie.jpg",
     "alt": "口座開設を中心に左右へ広がる紺色の蝶ネクタイ型の図と、5段階の枠、下でつながるデータ基盤のアイコン",
     "focus": "50% 55%",
     "tone": "light",
     "title": "認知から優良顧客化までのファネル",
     "ratio": 0.693
    },
    {
     "type": "image",
     "name": "LIFT",
     "tag": "資料",
     "src": "assets/works/bank-brand/13-lift-premise.jpg",
     "alt": "3列の比較。左2列はバツ印のついた棒グラフ、右列は同じ属性の中で接触者と非接触者を比べる棒グラフ",
     "focus": "50% 60%",
     "tone": "light",
     "title": "広告効果を純増で見る前提",
     "ratio": 0.693
    },
    {
     "type": "image",
     "name": "VIEWS",
     "tag": "資料",
     "src": "assets/works/bank-brand/14-lift-views.jpg",
     "alt": "3列の横棒グラフ。TestとControlの差を矢印で示し、全体・セグメント別・訴求別のリフトを比べる",
     "focus": "50% 60%",
     "tone": "light",
     "title": "純増リフトで見えること",
     "ratio": 0.693
    }
   ],
   "no": "29",
   "links": []
  },
  {
   "id": "dealer-community",
   "label": "地域ディーラーの日常接点",
   "title": "LOCAL COMMUNITY",
   "kicker": "CUSTOMER EXPERIENCE",
   "industry": "自動車販売（地域ディーラー）",
   "year": "2019–2022",
   "status": "企画から運用まで",
   "tags": [
    "cx",
    "web",
    "media",
    "loyalty",
    "store",
    "biz",
    "f-dealer"
   ],
   "subtitle": "車を買う時だけでなく、日常的に立ち寄る場所とアプリをつくる",
   "summary": "地域の自動車販売会社が運営する施設について、コンセプト、アプリとWebの画面設計、地域メディアの立ち上げ、ポイントの仕組み、運用までを支援した。",
   "can": [
    "施設とアプリのコンセプト",
    "アプリ・Webの画面設計と管理画面",
    "限られた予算でのポイントの仕組み",
    "取材から始める地域メディアの立ち上げ"
   ],
   "results": [
    "アプリのダウンロード数は目標を超えた",
    "地域メディアは3年近く高い頻度で更新を続け、地域名を含む大きな検索語で上位に表示された"
   ],
   "process": [
    "施設とアプリのコンセプト、取り組みの全体像の設計",
    "アプリ・Webの画面設計と管理画面、ポイントの仕組み",
    "地域メディアの立ち上げと運営"
   ],
   "team": [
    "lead",
    "planner",
    "designer",
    "prodd",
    "eng",
    "crm"
   ],
   "note": "広告会社のチームの一員として参画しました。施設名・社名・地名・人物は伏せています。",
   "tape": [
    "DAILY",
    "LOCAL",
    "COMMUNITY"
   ],
   "gallery": [
    {
     "src": "assets/works/dealer-community/11-concept-proposal.jpg",
     "kind": "image",
     "title": "コンセプト提案（課題・ステートメント・3本柱・全体像）",
     "caption": "ヒアリングで整理した課題、ステートメント、3本柱、事業全体の中での位置づけを提案したコンセプト資料の縮小図を4枚並べたもので、施設名・地名・社名は伏せています。",
     "alt": "2行2列に並んだ4枚の資料。課題の箇条書き、緑の大きなステートメント、3つの円の柱、日常期と車検期をつなぐ循環図",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/dealer-community/13-community-map.jpg",
     "kind": "image",
     "title": "施設の全体像イラスト",
     "caption": "施設の場の構成と、アプリのコインやチェックインの仕組みを1枚のイラストで可視化した資料で、店舗名・地名・第三者の画像は伏せています。",
     "alt": "2層の施設の俯瞰イラストの周りに、黄色い円の吹き出しでアプリの仕組みが説明されている",
     "focus": "50% 50%",
     "tone": "light",
     "ratio": 0.625
    },
    {
     "src": "assets/works/dealer-community/15-admin-console.jpg",
     "kind": "image",
     "title": "運営用の管理画面",
     "caption": "アプリのイベント・ニュース・チェックイン・会員情報を運営側で管理する管理画面の実画面で、サービス名とイベント名は一般表記にしています。",
     "alt": "左に濃いグレーのメニュー、右にイベント一覧と絞り込みフォーム、青い新規作成ボタンが並ぶ管理画面",
     "focus": "50% 40%",
     "tone": "light",
     "ratio": 0.629
    }
   ],
   "layers": [
    {
     "type": "image",
     "name": "MAP",
     "tag": "資料",
     "src": "assets/works/dealer-community/13-community-map.jpg",
     "alt": "2層の施設の俯瞰イラストの周りに、黄色い円の吹き出しでアプリの仕組みが説明されている",
     "focus": "50% 50%",
     "tone": "light",
     "title": "施設の全体像イラスト",
     "ratio": 0.625
    },
    {
     "type": "image",
     "name": "ADMIN",
     "tag": "管理画面",
     "src": "assets/works/dealer-community/15-admin-console.jpg",
     "alt": "左に濃いグレーのメニュー、右にイベント一覧と絞り込みフォーム、青い新規作成ボタンが並ぶ管理画面",
     "focus": "50% 40%",
     "tone": "light",
     "title": "運営用の管理画面",
     "ratio": 0.629
    },
    {
     "type": "image",
     "name": "CONCEPT",
     "tag": "資料",
     "src": "assets/works/dealer-community/11-concept-proposal.jpg",
     "alt": "2行2列に並んだ4枚の資料。課題の箇条書き、緑の大きなステートメント、3つの円の柱、日常期と車検期をつなぐ循環図",
     "focus": "50% 50%",
     "tone": "light",
     "title": "コンセプト提案（課題・ステートメント・3本柱・全体像）",
     "ratio": 0.625
    },
    {
     "type": "text",
     "name": "SCOPE",
     "heading": "DAILY<br>LOCAL<br>LOOP.",
     "items": [
      [
       "施設とアプリのコンセプト",
       "CONCEPT"
      ],
      [
       "画面設計と管理画面",
       "UI / ADMIN"
      ],
      [
       "コインの仕組み",
       "POINT"
      ],
      [
       "地域メディアの運営",
       "MEDIA"
      ]
     ],
     "last": "VISIT → CHECK-IN → RETURN",
     "tone": "accent"
    }
   ],
   "no": "30",
   "links": []
  }
 ],
 "archive": [
  {
   "no": "A01",
   "year": "2026",
   "industry": "自社開発",
   "tags": [
    "f-self",
    "stats",
    "proto",
    "web"
   ],
   "kind": "試作",
   "title": "統計手法を選ぶための診断ツール",
   "detail": "分析の目的とデータの形を答えると、合う統計手法と打ち手の候補が出る診断ツールを試作した。",
   "results": []
  },
  {
   "no": "A02",
   "year": "2026",
   "industry": "金融（消費者金融）",
   "tags": [
    "f-fin",
    "research",
    "cx",
    "kpi"
   ],
   "kind": "提案",
   "title": "申し込みの歩留まり改善に向けた調査設計",
   "detail": "申し込みから契約までの歩留まりを改善するために、調査の設計と競合のリサーチを行った。",
   "results": []
  },
  {
   "no": "A03",
   "year": "2025",
   "industry": "エンタメ（オンラインサービス）",
   "tags": [
    "f-ent",
    "research",
    "stats"
   ],
   "kind": "提案",
   "title": "消費者調査と10区分のセグメント設計",
   "detail": "出現率を踏まえて調査の区分を統合し費用を抑えたうえで、本調査の集計、10区分のセグメント、ペルソナまでを設計した（コンペ）。",
   "results": []
  },
  {
   "no": "A04",
   "year": "2024",
   "industry": "観光",
   "tags": [
    "f-tourism",
    "web",
    "brand",
    "kpi",
    "cx"
   ],
   "kind": "実施",
   "title": "観光公式サイトのリニューアル企画",
   "detail": "訪日客向けの公式サイトとアプリのリニューアルで、企画・デザイン、多言語対応、データ活用を企画した。",
   "results": [
    "イメージ項目や行動変容のスコアが上昇",
    "検索の評価が上がり、流入と回遊が増加",
    "CMSと自動翻訳の導入で運用の手間を削減"
   ]
  },
  {
   "no": "A05",
   "year": "2023–2024",
   "industry": "自動車",
   "tags": [
    "f-auto",
    "stats",
    "ads",
    "research"
   ],
   "kind": "実施",
   "title": "購買データと行動データを掛け合わせた広告データ分析",
   "detail": "データクリーンルームで購買データと行動データを掛け合わせ、ペルソナの設計、具体的な施策、シミュレーションまでを提案した。",
   "results": []
  },
  {
   "no": "A06",
   "year": "2022–2023",
   "industry": "自動車販売",
   "tags": [
    "f-dealer",
    "pricing",
    "stats",
    "mkt",
    "kpi"
   ],
   "kind": "実施",
   "title": "需要予測・価格設計と、値引きに頼らない販売の検証",
   "detail": "常態化した値引きを抑えながら台数の減少を最小限にするため、データの分析、需要予測、価格の設計、コミュニケーションの戦略づくりを支援した。",
   "results": [
    "前年比・全国平均比で粗利が増え、取り組みを継続"
   ]
  },
  {
   "no": "A07",
   "year": "2022",
   "industry": "自動車",
   "tags": [
    "f-auto",
    "ads",
    "bi",
    "kpi"
   ],
   "kind": "実施",
   "title": "集客広告の運用とダッシュボード",
   "detail": "集客用のDSP広告を運用。大量のインプレッションの分析、タグの管理、運用ダッシュボードの開発まで。",
   "results": [
    "他の媒体と比べて効率の高い運用を実現"
   ]
  },
  {
   "no": "A08",
   "year": "2021",
   "industry": "自動車",
   "tags": [
    "f-auto",
    "research",
    "media"
   ],
   "kind": "実施",
   "title": "会員サイトの調査とコンテンツの方針",
   "detail": "会員サイトの利用者調査を行い、コンテンツの方針を整理した。",
   "results": []
  },
  {
   "no": "A09",
   "year": "2020–2021",
   "industry": "自動車",
   "tags": [
    "f-auto",
    "web",
    "loyalty",
    "kpi",
    "brand"
   ],
   "kind": "実施",
   "title": "公式サイトのリニューアルとMAの導入",
   "detail": "サイトのリニューアルに向けた分析と戦略づくり、マーケティングオートメーションの導入によるシナリオ配信を支援した。",
   "results": [
    "サイトの来訪数と満足度が向上"
   ]
  },
  {
   "no": "A10",
   "year": "2020",
   "industry": "金融（カード）",
   "tags": [
    "f-fin",
    "stats",
    "research",
    "pr"
   ],
   "kind": "実施",
   "title": "決済データで読むコロナ禍の買い物の変化",
   "detail": "カードの決済データを分析し、コロナ禍の買い物行動の変化をレポートにまとめ、PRとウェビナーで発信した。",
   "results": [
    "多くのメディアに掲載され、連載にもつながった",
    "事業者向けのコンサルティングの企画につながった"
   ]
  },
  {
   "no": "A11",
   "year": "2018–2019",
   "industry": "商業施設",
   "tags": [
    "f-fashion",
    "ui",
    "web",
    "cx"
   ],
   "kind": "実施",
   "title": "公式アプリのリニューアル",
   "detail": "UI・UXとデザインの刷新、大量のコンテンツの見せ方、店舗の体験を高める機能、ローンチのコミュニケーションまで。",
   "results": [
    "ダウンロード数が増加"
   ]
  }
 ],
 "services": [
  {
   "id": "strategy",
   "short": "戦略・事業",
   "en": "STRATEGY",
   "name": "戦略・事業開発",
   "body": "事業の構想、新規事業、マーケティング戦略、ブランド体系。課題を分けて捉え、実行できる計画にする。",
   "can": [
    "事業構想・新規事業",
    "マーケティング戦略",
    "ブランド体系・名称",
    "KPIツリー",
    "ワークショップ設計",
    "ローンチ計画"
   ],
   "works": [
    "wallet-ads",
    "ai-journey",
    "bank-brand",
    "idea-studio",
    "taste-learn",
    "owned-media",
    "fx-loyalty",
    "music-hall",
    "dealer-community"
   ]
  },
  {
   "id": "cx",
   "short": "顧客体験",
   "en": "CX / LOYALTY",
   "name": "顧客体験・ロイヤルティ",
   "body": "店舗とECをつなぐオムニチャネル、会員制度、ロイヤルティプログラム。続けて選ばれる理由をつくる。",
   "can": [
    "オムニチャネル設計",
    "ロイヤルティプログラム",
    "会員制度・ランク設計",
    "店舗スタッフの活用",
    "評価制度とKPI",
    "CRM・MA"
   ],
   "works": [
    "omni-cx",
    "isp-loyalty",
    "fx-loyalty",
    "taste-learn",
    "beauty-app",
    "dealer-community",
    "app-growth"
   ]
  },
  {
   "id": "research",
   "short": "調査",
   "en": "RESEARCH",
   "name": "調査",
   "body": "定量調査、デプスインタビュー、競合と市場の調査。問いに合う方法で、生活者の本音と数字を集める。",
   "can": [
    "調査の企画・調査票",
    "デプスインタビュー",
    "消費者調査",
    "競合・市場調査",
    "ペルソナ"
   ],
   "works": [
    "fx-loyalty",
    "isp-loyalty",
    "price-research",
    "taste-learn",
    "reader-site",
    "condition-ui",
    "urban-inbound",
    "app-growth"
   ]
  },
  {
   "id": "stats",
   "short": "統計解析",
   "en": "STATISTICS",
   "name": "統計解析・プライシング",
   "body": "多変量解析、予測、因果推論、価格の分析。数字の裏にある構造を、意思決定に使える形で示す。",
   "can": [
    "PSM・NMS",
    "コンジョイント（階層ベイズ）",
    "価格弾力性・最適価格",
    "生存時間分析",
    "クラスタリング",
    "回帰分析",
    "Shapley値の要因分析",
    "差分の差分法・合成コントロール",
    "需要予測"
   ],
   "works": [
    "price-research",
    "isp-loyalty",
    "fx-loyalty",
    "bank-brand",
    "clean-room",
    "urban-inbound",
    "omni-cx",
    "ai-observatory",
    "tieup-ai"
   ]
  },
  {
   "id": "data",
   "short": "データ・BI",
   "en": "DATA / BI",
   "name": "データ活用・BI",
   "body": "計測の設計、アクセス解析、決済データの分析、ダッシュボード。関係者が同じ数字で話せる場をつくる。",
   "can": [
    "BIダッシュボード",
    "アクセス解析・GA4",
    "計測とタグの設計",
    "決済データ分析",
    "レポートの自動化",
    "データの連携"
   ],
   "works": [
    "marketing-command",
    "clean-room",
    "urban-inbound",
    "ai-visibility",
    "ai-observatory",
    "owned-media",
    "dealer-demo",
    "ad-signal"
   ]
  },
  {
   "id": "ai",
   "short": "AI活用",
   "en": "AI",
   "name": "AI活用",
   "body": "AI検索での見え方の計測、業務に入るAIエージェント、AIでの映像制作、AIを組み込んだツール。使いどころの設計から実装、運用まで。",
   "can": [
    "GEO・AI検索の計測",
    "業務用AIエージェント",
    "AIでの商品動画",
    "AIを組み込んだツール",
    "会議の可視化",
    "AIの寄与の金額換算"
   ],
   "works": [
    "ai-visibility",
    "ai-observatory",
    "ai-journey",
    "data-agent",
    "ai-film",
    "navi",
    "idea-studio",
    "beauty-ui",
    "marketing-command",
    "tieup-ai"
   ]
  },
  {
   "id": "design",
   "short": "デザイン",
   "en": "DESIGN / WEB",
   "name": "UI・UXデザイン・Web",
   "body": "サイト、アプリ、業務画面、プロトタイプ。情報の多い画面を、迷わず使えるかたちに。",
   "can": [
    "UI・UXデザイン",
    "Webサイト",
    "アプリ",
    "プロトタイプ",
    "デザインルール",
    "CMS"
   ],
   "works": [
    "navi",
    "beauty-app",
    "reader-site",
    "saas-site",
    "condition-ui",
    "beauty-ui",
    "dealer-demo",
    "idea-studio",
    "music-hall",
    "dealer-community",
    "app-growth"
   ]
  },
  {
   "id": "content",
   "short": "映像・広告",
   "en": "FILM / ADS / SNS",
   "name": "映像・広告・SNS",
   "body": "MV、商品動画、SNSのショート動画、広告の制作と運用。作って終わりにせず、反応を見て作り直す。",
   "can": [
    "MV制作",
    "商品動画",
    "SNSショート動画",
    "広告クリエイティブ",
    "広告運用",
    "SNS運用",
    "アーティストプロデュース",
    "PR"
   ],
   "works": [
    "ai-film",
    "crydope",
    "bank-brand",
    "music-hall",
    "saas-site"
   ]
  }
 ],
 "areaTags": {
  "strategy": [
   "biz",
   "mkt",
   "brand",
   "ws"
  ],
  "cx": [
   "cx",
   "omni",
   "loyalty",
   "store"
  ],
  "research": [
   "research"
  ],
  "stats": [
   "stats",
   "pricing"
  ],
  "data": [
   "bi"
  ],
  "ai": [
   "ai",
   "geo",
   "agent"
  ],
  "design": [
   "ui",
   "web",
   "proto"
  ],
  "content": [
   "mv",
   "video",
   "visual",
   "ads",
   "sns",
   "artist",
   "pr"
  ]
 },
 "roles": [
  {
   "id": "lead",
   "label": "統括・戦略",
   "en": "LEAD",
   "group": "strategy",
   "note": "代表の中井が、すべての案件で課題の整理と全体の設計を担う"
  },
  {
   "id": "planner",
   "label": "企画・プランナー",
   "en": "PLANNER",
   "group": "strategy",
   "note": "コンセプト、施策、ワークショップの企画"
  },
  {
   "id": "mktc",
   "label": "マーケコンサル",
   "en": "MARKETING",
   "group": "strategy",
   "note": "マーケティング戦略、メディア計画、KPI"
  },
  {
   "id": "dxc",
   "label": "DXコンサル",
   "en": "DX",
   "group": "strategy",
   "note": "業務とデータの変革、システムの選定"
  },
  {
   "id": "pm",
   "label": "PM・進行管理",
   "en": "PM",
   "group": "strategy",
   "note": "進行、体制、品質の管理"
  },
  {
   "id": "researchd",
   "label": "調査ディレクター",
   "en": "RESEARCH",
   "group": "data",
   "note": "調査票、インタビュー、調査会社の管理"
  },
  {
   "id": "analyst",
   "label": "データアナリスト",
   "en": "ANALYST",
   "group": "data",
   "note": "集計、分析、レポート、ダッシュボード"
  },
  {
   "id": "stat",
   "label": "統計解析",
   "en": "STATISTICS",
   "group": "data",
   "note": "多変量解析、予測モデル、因果推論"
  },
  {
   "id": "crm",
   "label": "MA・CRM",
   "en": "CRM",
   "group": "data",
   "note": "会員データ、シナリオ配信、ロイヤルティ"
  },
  {
   "id": "prodd",
   "label": "制作ディレクター",
   "en": "DIRECTOR",
   "group": "creative",
   "note": "サイト・アプリ・コンテンツの制作進行"
  },
  {
   "id": "designer",
   "label": "デザイナー（Web・UI）",
   "en": "DESIGN",
   "group": "creative",
   "note": "画面設計、UIデザイン、デザインルール"
  },
  {
   "id": "visual",
   "label": "映像・ビジュアル",
   "en": "VISUAL",
   "group": "creative",
   "note": "映像、写真、グラフィック、編集"
  },
  {
   "id": "sysd",
   "label": "システムディレクター",
   "en": "SYSTEM",
   "group": "tech",
   "note": "要件定義、データ連携、ベンダー管理"
  },
  {
   "id": "eng",
   "label": "エンジニア・AI実装",
   "en": "ENGINEER",
   "group": "tech",
   "note": "Web・ツール・AIの実装と自動化"
  },
  {
   "id": "sec",
   "label": "セキュリティコンサル",
   "en": "SECURITY",
   "group": "tech",
   "note": "情報の扱い、権限、リスクの点検"
  },
  {
   "id": "ads",
   "label": "広告運用",
   "en": "ADS",
   "group": "ops",
   "note": "運用型広告、DSP、効果分析"
  },
  {
   "id": "sns",
   "label": "SNS運用",
   "en": "SNS",
   "group": "ops",
   "note": "投稿の企画、運用、反応の分析"
  },
  {
   "id": "ec",
   "label": "EC運用",
   "en": "EC",
   "group": "ops",
   "note": "商品登録、販促、在庫と売場の連携"
  },
  {
   "id": "trainer",
   "label": "店舗研修・販売",
   "en": "RETAIL",
   "group": "ops",
   "note": "販売力と店舗運営の研修、接客の設計"
  },
  {
   "id": "fnb",
   "label": "飲食・店舗コンサル",
   "en": "F&B",
   "group": "ops",
   "note": "店舗の観察、運営改善、業態の検討"
  }
 ],
 "roleGroups": [
  {
   "id": "strategy",
   "en": "STRATEGY",
   "label": "戦略・企画"
  },
  {
   "id": "data",
   "en": "RESEARCH & DATA",
   "label": "調査・分析"
  },
  {
   "id": "creative",
   "en": "CREATIVE",
   "label": "制作・デザイン"
  },
  {
   "id": "tech",
   "en": "TECH & AI",
   "label": "開発・AI"
  },
  {
   "id": "ops",
   "en": "OPERATION",
   "label": "運用・現場"
  }
 ],
 "profile": {
  "name": "中井 健太郎",
  "en": "KENTARO NAKAI",
  "photo": "assets/profile/nakai-po2.jpg",
  "photo_note": "※目元と口元のぽーちゃん（猫）は本人の希望です",
  "pet": {
   "src": "assets/profile/po.jpg",
   "name": "ぽーちゃん（猫）"
  },
  "titles": [
   "株式会社スラッシュ 代表",
   "株式会社LU.TWIYO（クリエイティブ・エージェンシー） 取締役",
   "株式会社YOHAKU Planning プランナー"
  ],
  "lead": "",
  "body": [],
  "timeline": [
   [
    "2007",
    "大学在学中に、Web・映像会社の立ち上げに参画。Webサイトの制作、インフラの構築、広告の制作・運用を担当"
   ],
   [
    "2009",
    "デジタル・アドバタイジング・コンソーシアム株式会社（現 株式会社Hakuhodo DY ONE）に入社。マーケティングシステムの導入コンサルティングとデータ分析を担当"
   ],
   [
    "2012",
    "広告会社に転職。コミュニケーションの企画、調査分析、データ分析、デジタルマーケティングの企画を担当"
   ],
   [
    "2018",
    "並行して（副業にて）、ネイティブアプリの企画開発会社に参画。事業の企画とアプリの企画を担当"
   ],
   [
    "2019",
    "並行して（副業にて）、株式会社顧客時間に参画（のちに Chief Researcher、〜2026.3）"
   ],
   [
    "2020",
    "株式会社スラッシュを設立し、代表に就任"
   ],
   [
    "2021",
    "株式会社LU.TWIYO（クリエイティブ・エージェンシー）の取締役に就任"
   ],
   [
    "2022",
    "文化服装学院（服装科・夜間部）に入学。服づくりを学ぶ"
   ],
   [
    "2024",
    "文化服装学院（服装科・夜間部）を卒業"
   ],
   [
    "2026",
    "株式会社YOHAKU Planningにプランナーとして参画"
   ]
  ],
  "skills": [
   "事業・マーケティング戦略",
   "調査設計",
   "統計解析",
   "データ分析・BI",
   "AI活用",
   "UI・UX",
   "コミュニケーション企画",
   "アーティストプロデュース"
  ],
  "likes": [
   "猫と遊ぶ",
   "散歩",
   "食べる"
  ],
  "weak": [
   "忘れ物（かなりひどい）"
  ],
  "links": [
   {
    "label": "note",
    "href": "https://note.com/slash_"
   },
   {
    "label": "株式会社LU.TWIYO",
    "href": "https://twiyo.lu/"
   },
   {
    "label": "株式会社YOHAKU Planning",
    "href": "https://yohaku-planning.co.jp/"
   }
  ]
 },
 "partners": [
  {
   "name": "株式会社LU.TWIYO",
   "note": "クリエイティブ・エージェンシー。代表の中井が取締役を務める",
   "href": "https://twiyo.lu/"
  },
  {
   "name": "株式会社YOHAKU Planning",
   "note": "生活者理解を起点にした事業構想・顧客体験の設計。代表の中井がプランナーとして参画（2026〜）",
   "href": "https://yohaku-planning.co.jp/"
  },
  {
   "name": "株式会社顧客時間（〜2026.3）",
   "note": "企画・コンサルティング・分析。代表の中井が参画（2019〜2026.3、のちに Chief Researcher）"
  }
 ],
 "ai": [
  {
   "id": "ai-observatory",
   "no": "ORBIT",
   "title": "AIの推し方を、回答ごとに読み解く",
   "body": "4つのAI検索の実際の回答で、1つの車種がどの問いで推され、どこで外れるかを見る。回答のひとつひとつが、車の周りを回る点になる。",
   "media": "assets/works/ai-observatory/tile-orbit.webm",
   "focus": "50% 40%"
  },
  {
   "id": "navi",
   "no": "LIVE",
   "title": "会話を、その場で整理する",
   "body": "会議の文字起こしから、論点・決定・次に言うことを画面に出す。",
   "media": "assets/works/navi/04-board-loop.webm"
  },
  {
   "id": "dealer-demo",
   "no": "DEMO",
   "title": "提案を、動くデモで見せる",
   "body": "販売店の成績、取りこぼし、次の打ち手を7つの画面でつなぐ。車両の画像はAIで生成した。",
   "media": "assets/works/dealer-demo/08-intro-cockpit.jpg"
  },
  {
   "id": "ai-film",
   "no": "FILM",
   "title": "商品動画を、型ごとに作り分ける",
   "body": "UGC風・公式風・ストーリーの3つの型を、撮影を待たずに並べて比べる。",
   "media": "assets/works/ai-film/01-ugc.webm"
  },
  {
   "id": "ai-visibility",
   "no": "GEO",
   "title": "AI検索での見え方を、毎日測る",
   "body": "複数の生成AI・AI検索に毎日質問し、回答の中の言及・推奨・引用をスコアにする。",
   "media": "assets/works/ai-visibility/08-board-tour.webm"
  },
  {
   "id": "idea-studio",
   "no": "JUDGE",
   "title": "AIの審査役と、アイデアを鍛える",
   "body": "立場の違う審査役にアイデアをぶつけるワークショップ用のツール。",
   "media": "assets/works/idea-studio/05-ai-judges.jpg"
  },
  {
   "id": "data-agent",
   "no": "AGENT",
   "title": "頼めば、調べて根拠つきで返す",
   "body": "案件のチャットに常駐し、資料・数値・過去のやりとりを調べて、リンクとグラフをつけて答える。",
   "media": "assets/works/data-agent/01-thread.jpg"
  },
  {
   "id": "ai-visibility",
   "no": "VALUE",
   "title": "AIの寄与を、金額で語る",
   "body": "購買の段階ごとにAIの関与を金額に換算し、投資の判断に使える形にする。",
   "media": "assets/works/ai-visibility/24-ai-value.jpg"
  }
 ]
};
