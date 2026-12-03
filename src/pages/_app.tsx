import type { AppProps } from "next/app";
import Head from "next/head";
import { CacheProvider, type EmotionCache } from "@emotion/react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import Notification from "@/components/ui/Notification";
import { APP_NAME } from "@/config/app";
import theme from "@/config/theme";
import { createEmotionCache } from "@/lib/emotion";
import type { NextPageWithLayout } from "@/types/next";
import "@/styles/globals.css";

export type MyAppProps = AppProps & {
  Component: NextPageWithLayout;
  emotionCache?: EmotionCache;
};

const clientSideEmotionCache = createEmotionCache();

export default function App({
  Component,
  emotionCache = clientSideEmotionCache,
  pageProps,
}: MyAppProps) {
  const getLayout = Component.getLayout ?? ((page) => page);

  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <Head>
          <title>{APP_NAME}</title>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        <CssBaseline />
        {getLayout(<Component {...pageProps} />)}
        <Notification />
      </ThemeProvider>
    </CacheProvider>
  );
}
