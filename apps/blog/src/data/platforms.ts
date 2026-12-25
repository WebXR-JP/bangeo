import { STEAM_FRAME_WEBXR } from "./steam-frame-webxr";

export interface PlatformProfile {
	id: string;
	name: string;
	link: string;
	category: "browser" | "service";
	features: string[];
	notes?: string;
}

export const WEBXR_PLATFORMS: PlatformProfile[] = [
	{
		id: "chrome-android-xr",
		name: "Google Chrome（Android XR）",
		link: "https://developer.android.com/develop/xr/web",
		category: "browser",
		features: [
			"ヘッドセットや有線XRグラス向けにWebXRを案内しています（対象例: Samsung Galaxy XR、XREAL AURA）",
			"公式ドキュメント記載のAPI: Device API / AR / Gamepads / Hit Test / Hand Input / Anchors / Depth Sensing / Light Estimation",
		],
		notes:
			"2026年12月22日確認（公式ガイドは12月10日更新）。XREAL AURAは公式WebXRデモが公開されていますが、製品版でのWebXR動作は未確認です。プラットフォーム全体の一覧は、個別端末での動作を保証するものではありません。",
	},
	{
		id: "meta-quest-browser",
		name: "Meta Quest Browser",
		link: "https://developers.meta.com/horizon/release-notes/web/",
		category: "browser",
		features: [
			"ChromiumベースのMeta Questシリーズ標準ブラウザで、immersive-vrとimmersive-arに対応しています",
			"Hand Input Module（15.1+）、Depth Sensing（146.0+ / depth projection）、WebXRでのWebGPU描画（156.0+）に対応しています",
			"158.0で、動画レイヤーのallowSyntheticStereo、WebGPUでのDepth Sensingと動画レイヤー、没入モードのBluetoothゲームパッドに対応しました",
		],
		notes:
			"2026年12月23日確認。公式ページで確認できる最新は158.0（2026年12月14日付、Chromium 158）です。152.1で加わったWebGPU composition layersは実験機能として案内されています。端末ごとの配布状況や実測結果は未確認です。一次情報: https://developers.meta.com/vr/downloads/package/browser/158.0?view=full_width",
	},
	{
		id: "wolvic",
		name: "Wolvic",
		link: "https://wolvic.com/",
		category: "browser",
		features: [
			"Igaliaが開発するオープンソースのXRブラウザです（Firefox Realityの後継）",
			"Meta Quest、PICO、VIVE、Lynxなどの主要なスタンドアロン型ヘッドセットで利用できます",
		],
		notes:
			"Quest・PICO・VIVEの各公式ストアから導入できます。最新は、GeckoベースのWolvic 1.11.1とChromiumベースのWolvic 1.5です。1.11.1は2026年12月22日、1.5は12月17日に公開されました（2026年12月25日確認）。1.11.1は、一時停止中にすべてのタブを閉じるとアプリが突然終了することがある不具合を直しています。各ストアへの1.11.1の配信状況は確認していません。公式の変更点にWebXR APIの追加はありません。一次情報: https://wolvic.com/blog/ https://github.com/Igalia/wolvic/releases/tag/v1.11.1",
	},
	{
		id: "pico-browser",
		name: "PICO Browser",
		link: "https://www.pico-interactive.com/",
		category: "browser",
		features: [
			"ChromiumベースのPICOシリーズ標準ブラウザで、immersive-vrに対応しています",
			"PICO 4やPICO 4 UltraでWebXRのVRコンテンツを開けます",
		],
		notes:
			"PICOスタンドアロン機の標準ブラウザです。別ブラウザとしてWolvicをサイドロードして使う方法もあります。PICO Space ProのPICO OS 6は、開発者向け資料でブラウザのWebXRコンテンツへの対応を案内していますが、実機での動作は未確認です（2026年12月22日確認）。",
	},
	{
		id: "vive-browser",
		name: "VIVE Browser",
		link: "https://www.vive.com/",
		category: "browser",
		features: [
			"HTC VIVEスタンドアロン機の標準ブラウザで、WebXRに対応しています",
			"VIVE Focus VisionやVIVE XR EliteでそのままWebXRコンテンツを開けます",
		],
		notes: "VIVE Browserのほか、WolvicもVIVE公式ストアから導入できます。",
	},
	{
		id: "safari-visionos",
		name: "Safari（visionOS）",
		link: "https://developer.apple.com/visionos/",
		category: "browser",
		features: [
			"Apple Vision ProのSafariでimmersive-vrに対応しています（immersive-arは未確認）",
			"視線と手のジェスチャーでWebXRコンテンツを操作できます",
		],
		notes:
			"2026年12月22日確認。Safari 27.3（2026年12月14日公開）で、offsetRayを省略するとWebXRのHit Testが失敗する不具合が修正されました。immersive-arへの対応は発表されていません。iOS・macOSのSafariとは仕様が異なるため、拡張機能の対応はOSとブラウザのバージョンごとに確認してください。一次情報: https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes",
	},
	{
		id: "chrome-android",
		name: "Google Chrome（Android）",
		link: "https://web.dev/articles/webxr",
		category: "browser",
		features: [
			"ARCore対応端末でWebXR AR Module（immersive-ar）に対応しています",
			"Hit Test、DOM Overlays、Anchors、Hand Input（131+）、Layers・Plane Detection（147+）に対応しています",
		],
		notes:
			"ARCore対応端末が前提です。スマートフォン向けWebXR ARの代表的な実行環境です。",
	},
	{
		id: "samsung-internet",
		name: "Samsung Internet",
		link: "https://developer.samsung.com/internet",
		category: "browser",
		features: [
			"Android向けブラウザで、ARCore経由のWebXR ARに対応しています",
			"Samsung Galaxy XR（Android XR）向けにも提供されています",
		],
		notes: "Chromeと同じChromiumベースで動作します。",
	},
	{
		id: "chromium-steam-frame",
		name: "Chromium（Steam Frame / SteamOS）",
		link: STEAM_FRAME_WEBXR.articleUrl,
		category: "browser",
		features: [
			STEAM_FRAME_WEBXR.summary,
			"安定版のSteamOS 0.5以降とChromium 157以降が条件です",
		],
		notes: `${STEAM_FRAME_WEBXR.limitations}（${STEAM_FRAME_WEBXR.lastChecked}に公式情報を確認）。一次情報: ${STEAM_FRAME_WEBXR.sourceUrl}`,
	},
	{
		id: "chrome-edge-desktop",
		name: "Google Chrome / Microsoft Edge（デスクトップ）",
		link: "https://chromestatus.com/features?q=webxr",
		category: "browser",
		features: [
			"PC接続型ヘッドセットとOpenXRランタイムを組み合わせてWebXRを利用できます",
			"Hand Input Module（131+）に対応しています。両ブラウザともChromiumベースです",
		],
		notes:
			"HTC VIVE Pro 2などのPCVRヘッドセットを接続したPCでWebXRコンテンツを開けます。",
	},
	{
		id: "xrift",
		name: "XRift",
		link: "https://xrift.net/",
		category: "service",
		features: [
			"アプリを入れずにブラウザから参加できるメタバースサービスです",
			"React Three Fiberベースでワールドを構築でき、URLを共有するだけで入れます",
		],
		notes:
			"PC・スマートフォン・VRヘッドセットから同じワールドへ入れる国内発のサービスです。",
	},
	{
		id: "deovr",
		name: "DeoVR",
		link: "https://deovr.com/",
		category: "service",
		features: [
			"360°・180°・3DのVR動画や写真を配信するメディアプラットフォームです",
			"8K・120fps再生やパススルー表示に対応しています",
		],
		notes: "Webブラウザと専用アプリの両方で利用できます。",
	},
];
