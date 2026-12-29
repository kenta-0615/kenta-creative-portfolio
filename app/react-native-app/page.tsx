import { createPageMetadata } from "@/lib/page-metadata";
import { ReactNativePortfolioTemplate } from "@/components/templates/react-native-portfolio-template";

export const metadata = createPageMetadata({
  title: "React Nativeアプリ制作事例",
  description: "React Native・Expo・TypeScriptで実装した、習慣記録、進捗可視化、端末保存、アクセシビリティ対応を含むモバイルアプリの自主制作事例です。",
  path: "/react-native-app",
});

export default function ReactNativeAppPage(){ return <ReactNativePortfolioTemplate/>; }
