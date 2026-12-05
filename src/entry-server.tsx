import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { ROUTE_META, siteConfig } from './config/site';

export const siteMeta = {
  appName: siteConfig.appName,
  operatorName: siteConfig.operatorName,
  siteUrl: siteConfig.siteUrl,
  supportEmail: siteConfig.supportEmail,
  privacyEmail: siteConfig.privacyEmail,
};

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>
  );

  const meta = ROUTE_META[url] ?? ROUTE_META['/'];
  return {
    html,
    title: meta.title,
    description: meta.description,
  };
}
