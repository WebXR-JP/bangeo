export type Stage = 1 | 2 | 3 | 4 | 5;

export type BrowserKey = "chromeDesktop" | "chromeAndroid" | "quest" | "safari";

export type WebXRCategory = "Core" | "AR" | "Input" | "Rendering" | "Session";

export interface BrowserSupport {
	chromeDesktop: string;
	chromeAndroid: string;
	quest: string;
	safari: string;
}

export interface WebXRFeature {
	name: string;
	stage: Stage;
	category: WebXRCategory;
	support: BrowserSupport;
	description: string;
	specUrl?: string;
	specLastChecked: string;
	supportLastChecked?: string;
}

export interface WebXRSpecUpdate {
	specName: string;
	publishedAt: string;
	docType: string;
	specUrl: string;
	summary: string;
	changes: string[];
}

export type WebXRWgDiscussionStatus = "議論中" | "追跡中";

export interface WebXRWgDiscussion {
	title: string;
	publishedAt: string;
	status: WebXRWgDiscussionStatus;
	sourceUrl: string;
	issueUrl?: string;
	summary: string;
	topics: string[];
	relatedFeatures: string[];
	articleCandidate: boolean;
}

export interface StageInfo {
	id: Stage;
	name: string;
	desc: string;
	barClass: string;
	badgeClass: string;
	circleClass: string;
}

export const WEBXR_BROWSER_COLUMNS: Array<{ key: BrowserKey; label: string }> =
	[
		{ key: "chromeDesktop", label: "Chrome（デスクトップ）" },
		{ key: "chromeAndroid", label: "Chrome（Android）" },
		{ key: "quest", label: "Quest Browser" },
		{ key: "safari", label: "Safari（iOS/macOS）" },
	];

export const WEBXR_SPEC_UPDATES: WebXRSpecUpdate[] = [
	{
		specName: "WebXR Device API",
		publishedAt: "2026-12-04",
		docType: "勧告候補草案（CRD）",
		specUrl: "https://www.w3.org/TR/2026/CRD-webxr-20261204/",
		summary:
			"2026年12月4日公開の勧告候補草案です。前回（10月29日公開）からの変更は処理手順の修正で、新しい機能の追加ではありません。ブラウザへの反映時期は別途確認が必要です。",
		changes: [
			"updateRenderState()で、passthroughFullyObscuredだけを指定した呼び出しが無視される記述を修正",
			"makeXRCompatible()で、権限を確認する前にPromiseを作るよう手順を修正",
			"許可済みの機能一覧を読む前に、XRデバイスの有無を確認するよう手順を修正",
		],
	},
	{
		specName: "WebXR Layers API Level 1",
		publishedAt: "2026-12-18",
		docType: "ワーキングドラフト（WD）",
		specUrl: "https://www.w3.org/TR/2026/WD-webxrlayers-1-20261218/",
		summary:
			"2026年12月18日公開のワーキングドラフトです。動画用レイヤーの機能が増え、平面パネルの寸法の説明が明確になりました。新しい動画機能のうちallowSyntheticStereoは、Quest Browser 158.0のリリースノートに記載があります。",
		changes: [
			"魚眼レンズの映像を表示するXRFisheyeLayerの追加",
			"左右の映像を別々に持つ動画向けのstereoレイアウトを定義",
			"2D動画の立体表示を許可するallowSyntheticStereoの追加",
			"左右・上下に並べた立体映像で、両眼に同じ領域が返る記述を修正",
			"XRQuadLayerのwidthとheightは中心から端までの長さと明記（全体は2倍の大きさ）",
			"動画用レイヤーはredrawイベントの対象外と明記",
		],
	},
];

export const WEBXR_WG_DISCUSSIONS: WebXRWgDiscussion[] = [
	{
		title: "QRコードを認識するMarker Trackingのワーキンググループ移行",
		publishedAt: "2026-12-16",
		status: "議論中",
		sourceUrl: "https://www.w3.org/2026/12/15-immersive-web-minutes.html",
		issueUrl: "https://github.com/immersive-web/marker-tracking/issues/25",
		summary:
			"2026年12月15日（日本時間12月16日）の会議で、現実のQRコードを認識するMarker Trackingを、コミュニティグループからワーキンググループへ移すかが話し合われました。議事録は草案で、移行の正式な決議は記載されていません。",
		topics: [
			"カメラ映像をページに渡さず、QRコードの内容と位置だけを取得する仕組み",
			"移行には2つ以上の実装予定者が必要で、Samsungに続く参加者を募集",
			"あらかじめ登録した画像を追うImage Trackingとは別の提案",
		],
		relatedFeatures: ["Marker Tracking", "Image Tracking"],
		articleCandidate: true,
	},
	{
		title: "HTML model要素のSTL対応と座標の変更",
		publishedAt: "2026-12-18",
		status: "追跡中",
		sourceUrl: "https://immersive-web.github.io/model-element/",
		issueUrl: "https://github.com/immersive-web/model-element/issues/189",
		summary:
			"12月にコミュニティグループの草案へ、STLの扱い、色の指定、アニメーションの再生操作、CSSに合わせた座標の変更が加わりました。WebXR本体の仕様ではなく、ブラウザでの対応は未確認です。",
		topics: [
			"STLは1単位を1ミリとし、GLB・USDZとともに必須形式とする案",
			"素材のないモデルの色を指定するsurfacecolor属性",
			"play()、pause()、currentTimeなどの再生操作",
			"Y軸をCSSと同じ下向きに変更",
		],
		relatedFeatures: ["HTML model element", "Immersive Web CG"],
		articleCandidate: true,
	},
	{
		title: "Spatial CSSのワーキングドラフト公開",
		publishedAt: "2026-12-17",
		status: "追跡中",
		sourceUrl: "https://www.w3.org/TR/css-spatial-1/",
		summary:
			"CSSで要素を奥行き方向に配置するCSS Spatial Layout Module Level 1が、W3CのCSSワーキンググループから公開されました。WebXRの仕様ではなく、通常のWebページの中で立体を扱う仕組みです。",
		topics: [
			"spatial: portalによる、ページの奥に広がる3D空間",
			"visionOS 27.3のSafariで一部をプレビュー提供（設定で有効化が必要）",
			"Safariのプレビューと草案で、環境マップの書き方などに違い",
		],
		relatedFeatures: ["CSS Spatial Layout", "HTML model element"],
		articleCandidate: true,
	},
	{
		title: "Sneeze（Open Metaverse Browser Engine）",
		publishedAt: "2026-06-15",
		status: "追跡中",
		sourceUrl: "https://omb.wiki/sneeze",
		issueUrl: "https://github.com/MetaverseStandards/sneeze",
		summary:
			"Metaverse Standards ForumとRP1がOMBIの一環として発表したオープンソースのメタバースブラウザエンジンです。WebXR Device APIの更新ではなく、SOMやWebAssemblyサンドボックス、OpenXR、ANARIなどを組み合わせるSpatial Webの周辺動向として見ています。",
		topics: [
			"Scene Object Model（SOM）による複数オリジン・複数サービスの3Dシーン合成",
			"URL遷移ではなく、位置や距離をもとに周囲の空間サービスを見つける仕組み",
			"サービスごとのWebAssemblyサンドボックスと権限モデル",
			"OpenXR、ANARI、glTF、SPIR-V、RMAPを組み合わせたネイティブ寄りの構成",
			"現時点では初期公開の参照・実験実装という位置づけ",
		],
		relatedFeatures: [
			"Spatial Web",
			"Open Metaverse Browser Initiative",
			"WebXR Device API",
		],
		articleCandidate: true,
	},
	{
		title: "HTML-in-CanvasとWebXRの連携",
		publishedAt: "2026-05-19",
		status: "議論中",
		sourceUrl: "https://www.w3.org/2026/05/19-immersive-web-minutes.html",
		issueUrl: "https://github.com/immersive-web/webxr/issues/1414",
		summary:
			"Immersive Webの対面会議（Day 1）で、HTML-in-CanvasをWebXRの空間UIに応用できるかが議論されました。DOMをそのままXR空間に置くというより、canvas・テクスチャ・レイヤー・入力イベントをどう結びつけるかが論点です。",
		topics: [
			"HTML-in-Canvasによるcanvas子要素の描画と3D CSS transformを使ったDOM表示",
			"WebXR固有の入力（target ray、テレポート、ブラウザ提供カーソル）との連携",
			"2Dクワッドレイヤーへのレイキャストとx/y座標の対応づけ（球面への貼り付けは当面対象外）",
			"Layers APIを使わずCSS transformで平面UIを作る案との比較",
			"HTML-in-Canvas側との追加協議を予定",
		],
		relatedFeatures: ["WebXR DOM Overlays Module", "WebXR Layers API Level 1"],
		articleCandidate: true,
	},
	{
		title: "フォービエーション（中心窩レンダリング）のAPI公開方法",
		publishedAt: "2026-05-19",
		status: "追跡中",
		sourceUrl: "https://www.w3.org/2026/05/19-immersive-web-minutes.html",
		issueUrl: "https://github.com/immersive-web/webxr/issues/32",
		summary:
			"WebXRにおけるフォービエーションの議論では、WebGPUや可変レートシェーディング（VRS）との関係に加え、視線情報に伴うプライバシー保護が大きな論点です。まずは固定フォービエーションから仕様化する案が検討されています。",
		topics: [
			"WebGPUの可変レートシェーディング（gpuweb/gpuweb#450）との連携",
			"フォービエーションマップ用テクスチャの公開範囲と読み戻し制限",
			"視線連動フォービエーションによる視線情報漏洩リスクへの配慮",
			"固定フォービエーションを先行し、視線連動は別拡張とする案",
			"将来の動的フォービエーション向けイベント（onFoveationChangeなど）の検討",
		],
		relatedFeatures: [
			"WebXR Device API",
			"WebXR/WebGPU Binding Module - Level 1",
		],
		articleCandidate: false,
	},
	{
		title: "ARグラス向けの背景透過度（opacity）制御",
		publishedAt: "2026-05-20",
		status: "議論中",
		sourceUrl: "https://www.w3.org/2026/05/20-immersive-web-minutes.html",
		issueUrl: "https://github.com/immersive-web/webxr-ar-module/issues/93",
		summary:
			"光学シースルー型のARグラスでは、現実の背景をどの程度暗く見せるか（調光）をWebXR側から制御したい要望があります。opacityや調光の制御をどこまでWebに許可するかが議論されています。",
		topics: [
			"光学シースルー型（Android XR対応ARグラスなど）向けの調光ニーズ",
			"非対応デバイスでは無効になる機能検出の仕組み",
			"updateRenderState経由でopacityを取得・設定する案",
			"ブラウザ側で設定値を制限・無視できる仕組み",
			"デバイスが違っても同じ値で近い効果を得られる数値範囲の設計",
		],
		relatedFeatures: ["WebXR Augmented Reality Module - Level 1"],
		articleCandidate: false,
	},
];

export const WEBXR_STATUS_META = {
	browserReferencesLastChecked: "2026年12月23日",
	deviceNotes: {
		xrealAura: {
			lastChecked: "2026年12月22日",
			summary:
				"XREAL AURAは日本でも発売済みです。公式WebXRデモはありますが、製品版でのWebXR動作は未確認です。Android XRのAPI対応一覧は、AURAの各モードや実データ取得を実測した結果ではありません。",
			sourceUrl: "https://www.xreal.com/uk/blog/project-aura-google-io-2026",
		},
	},
	sources: {
		standards: "https://www.w3.org/TR/?filter-tr-name=webxr",
		docTypes: "https://www.w3.org/TR/tr/",
		proposals: "https://github.com/immersive-web/proposals/issues",
		chromeStatus: "https://chromestatus.com/features?q=webxr",
		mdnBcd: "https://github.com/mdn/browser-compat-data",
		metaHorizonReleaseNotes:
			"https://developers.meta.com/vr/downloads/package/browser/158.0?view=full_width",
	},
};

export const WEBXR_STAGES: StageInfo[] = [
	{
		id: 1,
		name: "アイデア",
		desc: "Idea",
		barClass: "bg-gray-300",
		badgeClass: "bg-gray-300",
		circleClass: "bg-gray-300 text-gray-950",
	},
	{
		id: 2,
		name: "エディターズドラフト",
		desc: "ED/CG",
		barClass: "bg-slate-300",
		badgeClass: "bg-slate-300",
		circleClass: "bg-slate-300 text-gray-950",
	},
	{
		id: 3,
		name: "ワーキングドラフト",
		desc: "WD/DS",
		barClass: "bg-red-600",
		badgeClass: "bg-red-600 text-white",
		circleClass: "bg-red-600 text-gray-950",
	},
	{
		id: 4,
		name: "勧告候補",
		desc: "CRD/CR/CS",
		barClass: "bg-emerald-300",
		badgeClass: "bg-emerald-300",
		circleClass: "bg-emerald-300 text-gray-950",
	},
	{
		id: 5,
		name: "勧告",
		desc: "REC",
		barClass: "bg-emerald-400",
		badgeClass: "bg-emerald-400",
		circleClass: "bg-emerald-400 text-gray-950",
	},
];

export const WEBXR_STAGE_BY_ID = WEBXR_STAGES.reduce(
	(acc, stage) => {
		acc[stage.id] = stage;
		return acc;
	},
	{} as Record<Stage, StageInfo>,
);

export const WEBXR_FEATURES: WebXRFeature[] = [
	{
		specLastChecked: "2026年12月22日",
		name: "WebXR Device API",
		stage: 4,
		category: "Core",
		support: {
			chromeDesktop: "79+",
			chromeAndroid: "79+",
			quest: "対応",
			safari: "未対応",
		},
		description:
			"W3Cの勧告候補草案（CRD、2026年12月4日）。VR/ARデバイスのセンサーやヘッドマウントディスプレイへアクセスする仕組みを定める中核仕様です。正式なW3C勧告ではなく、実装とテストを通じて勧告に向けた確認を進めている段階です。",
		specUrl: "https://www.w3.org/TR/2026/CRD-webxr-20261204/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "WebXR Augmented Reality Module - Level 1",
		stage: 4,
		category: "Core",
		support: {
			chromeDesktop: "未対応",
			chromeAndroid: "81+",
			quest: "対応",
			safari: "未対応",
		},
		description:
			"W3Cの勧告候補草案（2025年4月25日）。WebXR Device APIにAR向けの機能を追加する拡張仕様です。WGでは光学シースルー型ARグラス向けの背景透過度（opacity / dimming）制御も議論されています（未確定）。",
		specUrl: "https://www.w3.org/TR/webxr-ar-module-1/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "WebXR Gamepads Module - Level 1",
		stage: 3,
		category: "Input",
		support: {
			chromeDesktop: "79+",
			chromeAndroid: "79+",
			quest: "対応",
			safari: "未対応",
		},
		description:
			"W3Cのワーキングドラフト（2025年7月7日）。XRコントローラーのボタン、トリガー、スティックなどの入力を扱う仕様です。",
		specUrl: "https://www.w3.org/TR/webxr-gamepads-module-1/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "WebXR Hit Test Module",
		stage: 3,
		category: "AR",
		support: {
			chromeDesktop: "未対応",
			chromeAndroid: "81+",
			quest: "対応",
			safari: "未対応",
		},
		description:
			"W3Cのワーキングドラフト（2025年12月11日）。現実空間の平面や物体に対してヒットテストを行う方法を定める仕様です。",
		specUrl: "https://www.w3.org/TR/webxr-hit-test-1/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "WebXR DOM Overlays Module",
		stage: 3,
		category: "AR",
		support: {
			chromeDesktop: "未対応",
			chromeAndroid: "83+",
			quest: "対応",
			safari: "未対応",
		},
		description:
			"W3Cのワーキングドラフト（2024年9月24日）。没入型セッション中に単一のDOM要素を2Dオーバーレイとして重ねて表示する仕様です。WGではHTML-in-Canvasとの連携も議論されています（未確定）。",
		specUrl: "https://www.w3.org/TR/webxr-dom-overlays-1/",
	},
	{
		specLastChecked: "2026年12月22日",
		supportLastChecked: "2026年12月23日",
		name: "WebXR Layers API Level 1",
		stage: 3,
		category: "Rendering",
		support: {
			chromeDesktop: "147+",
			chromeAndroid: "147+",
			quest: "16.1+",
			safari: "未対応",
		},
		description:
			"W3Cのワーキングドラフト（2026年12月18日）。コンポジターが管理するレイヤーを使い、描画効率や視認性、遅延の改善を目指す仕様です。Chromeの対応は基本機能のみで、動画用のXRMediaBindingは未対応です。12月の草案で加わった機能のうち、allowSyntheticStereoはQuest Browser 158.0で対応が記載されました。魚眼映像のXRFisheyeLayerの対応は未確認です。",
		specUrl: "https://www.w3.org/TR/webxrlayers-1/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Anchors",
		stage: 2,
		category: "AR",
		support: {
			chromeDesktop: "未対応",
			chromeAndroid: "85+",
			quest: "対応",
			safari: "未対応",
		},
		description:
			"WGのエディターズドラフト（2026年4月27日）。空間内に基準点となるアンカーを作成し、オブジェクトの位置を安定して固定するための仕様です。",
		specUrl: "https://immersive-web.github.io/anchors/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "WebXR Lighting Estimation API Level 1",
		stage: 3,
		category: "AR",
		support: {
			chromeDesktop: "未対応",
			chromeAndroid: "90+",
			quest: "対応",
			safari: "未対応",
		},
		description:
			"W3Cのワーキングドラフト（2025年12月11日）。周囲の明るさや光の色を推定して取得し、XRの描画に反映する仕様です。",
		specUrl: "https://www.w3.org/TR/webxr-lighting-estimation-1/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "WebXR Hand Input Module - Level 1",
		stage: 3,
		category: "Input",
		support: {
			chromeDesktop: "131+",
			chromeAndroid: "131+",
			quest: "15.1+",
			safari: "未対応",
		},
		description:
			"W3Cのワーキングドラフト（2026年10月29日）。手や指の関節位置を追跡し、ハンドトラッキング入力を扱う仕様です。",
		specUrl: "https://www.w3.org/TR/webxr-hand-input-1/",
	},
	{
		specLastChecked: "2026年12月22日",
		supportLastChecked: "2026年12月23日",
		name: "WebXR/WebGPU Binding Module - Level 1",
		stage: 2,
		category: "Rendering",
		support: {
			chromeDesktop: "132+（Flag）",
			chromeAndroid: "132+（Flag）",
			quest: "156.0+",
			safari: "未対応",
		},
		description:
			"WGのエディターズドラフト（2026年12月15日）。WebGPUを使ってWebXRセッションへ描画するための連携仕様です。Quest Browser 156.0（2026年11月13日）のリリースノートに対応が記載されました。152.1で加わったcomposition layersは実験機能として案内されたもので、個別機能の利用条件は分けて確認してください。158.0ではWebGPUでのDepth Sensingと動画レイヤーも加わりました。Chromeでは実験用フラグが必要です。",
		specUrl: "https://immersive-web.github.io/webxr-webgpu-binding/",
	},
	{
		specLastChecked: "2026年12月22日",
		supportLastChecked: "2026年12月23日",
		name: "WebXR Depth Sensing Module",
		stage: 3,
		category: "AR",
		support: {
			chromeDesktop: "未対応",
			chromeAndroid: "90+",
			quest: "対応（depth projectionは146.0+・実験的）",
			safari: "未対応",
		},
		description:
			"W3Cのワーキングドラフト（2026年8月25日）。周囲の深度情報を取得し、現実の物体による遮蔽（オクルージョン）などに使う仕様です。Quest Browserは以前から深度の取得に対応し、146.0（2026年4月21日）でdepth projectionが実験機能として加わりました。158.0（2026年12月14日）では、WebGPUを使うWebXRでの深度取得が記載されました。",
		specUrl: "https://www.w3.org/TR/webxr-depth-sensing-1/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Plane Detection",
		stage: 2,
		category: "AR",
		support: {
			chromeDesktop: "未確認",
			chromeAndroid: "147+",
			quest: "31.2+",
			safari: "未対応",
		},
		description:
			"WGのエディターズドラフト（2026年3月30日）。デバイスが検出した床や壁などの平面情報を取得する拡張仕様です。",
		specUrl: "https://immersive-web.github.io/plane-detection/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Mesh Detection",
		stage: 2,
		category: "AR",
		support: {
			chromeDesktop: "未確認",
			chromeAndroid: "148+（Flag）",
			quest: "31.2+",
			safari: "未対応",
		},
		description:
			"コミュニティグループの草案（2026年2月2日）。周囲の環境メッシュを取得し、遮蔽や衝突判定に使う拡張仕様です。",
		specUrl: "https://immersive-web.github.io/real-world-meshing/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Raw Camera Access",
		stage: 2,
		category: "AR",
		support: {
			chromeDesktop: "未対応",
			chromeAndroid: "107+",
			quest: "対応",
			safari: "未対応",
		},
		description:
			"コミュニティグループの草案（2025年12月11日）。immersive-arセッション中の背面カメラ映像へ直接アクセスする拡張仕様です。",
		specUrl: "https://immersive-web.github.io/raw-camera-access/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Navigation",
		stage: 2,
		category: "Session",
		support: {
			chromeDesktop: "未確認",
			chromeAndroid: "未確認",
			quest: "未確認",
			safari: "未対応",
		},
		description:
			"設計文書ベースの提案です。ブラウザ側の判断で没入セッションを引き継ぎ、`sessiongranted`イベントなどを使って没入状態のままページ遷移できる仕組みを目指しています。",
		specUrl:
			"https://github.com/immersive-web/webxr/blob/master/designdocs/navigation.md",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Body Tracking",
		stage: 2,
		category: "Input",
		support: {
			chromeDesktop: "未確認",
			chromeAndroid: "未確認",
			quest: "40.2+",
			safari: "未対応",
		},
		description:
			"コミュニティグループの草案（2026年11月10日）。全身の関節情報を取得し、アバターの動きなどに反映するための仕様です。",
		specUrl: "https://immersive-web.github.io/body-tracking/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Face Tracking",
		stage: 1,
		category: "Input",
		support: {
			chromeDesktop: "未確認",
			chromeAndroid: "未確認",
			quest: "未確認",
			safari: "未対応",
		},
		description:
			"提案段階の仕様です。表情や視線に関する係数データを取得し、アバター表現などに使うことを想定しています。",
		specUrl: "https://github.com/immersive-web/webxr-face-tracking-1/",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Eye Tracking",
		stage: 1,
		category: "Input",
		support: {
			chromeDesktop: "未確認",
			chromeAndroid: "未確認",
			quest: "未確認",
			safari: "未対応",
		},
		description:
			"提案段階の議論（Issue #79）です。視線入力の要件やプライバシーへの配慮について検討しています。",
		specUrl: "https://github.com/immersive-web/proposals/issues/79",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Marker Tracking",
		stage: 2,
		category: "AR",
		support: {
			chromeDesktop: "未確認",
			chromeAndroid: "未確認",
			quest: "未確認",
			safari: "未対応",
		},
		description:
			"コミュニティグループの草案（2026年12月9日更新）。現実のQRコードを認識し、内容と位置を取得する拡張仕様です。カメラ映像そのものはページに渡しません。",
		specUrl: "https://github.com/immersive-web/marker-tracking",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Image Tracking",
		stage: 2,
		category: "AR",
		support: {
			chromeDesktop: "未確認",
			chromeAndroid: "未確認",
			quest: "未確認",
			safari: "未対応",
		},
		description:
			"コミュニティグループの草案です。アプリがあらかじめ登録した画像を現実の中から見つけ、位置を追跡します。QRコードの認識はMarker Trackingに分かれました。",
		specUrl: "https://github.com/immersive-web/image-tracking",
	},
	{
		specLastChecked: "2026年12月22日",
		name: "Capture",
		stage: 2,
		category: "Rendering",
		support: {
			chromeDesktop: "未確認",
			chromeAndroid: "未確認",
			quest: "未確認",
			safari: "未対応",
		},
		description:
			"エディターズドラフト（仕様本文の最終更新は2022年6月1日）。XR体験の画面を、現実の映像も含めて撮影・録画するための仕様です。",
		specUrl: "https://immersive-web.github.io/capture/",
	},
];
