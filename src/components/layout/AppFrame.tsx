import type { ReactNode } from "react";

type AppFrameProps = {
  sidebar: ReactNode;
  tabBar?: ReactNode;
  /** A strip across the top of the page column, e.g. the stock ticker. */
  topBar?: ReactNode;
  children: ReactNode;
};

// The app's grid: desktop sidebar, the page column and the phone tab bar; the shell and its loading skeleton share it.
export function AppFrame({ sidebar, tabBar, topBar, children }: AppFrameProps) {
  return (
    <div className="relative isolate min-h-dvh lg:grid lg:grid-cols-app">
      {sidebar}
      <main className="relative isolate mx-auto w-full max-w-160 min-w-0 overflow-x-clip px-4 pb-36 sm:px-6 lg:max-w-none lg:px-8 lg:pb-8">
        {topBar}
        {children}
      </main>
      {tabBar}
    </div>
  );
}
