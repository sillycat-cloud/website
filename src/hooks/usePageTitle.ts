import { useEffect } from 'react'

const SITE_TITLE = 'sillycat.cloud: a silly cloud service'

/** Sets the browser tab title; pass nothing for the plain site title. */
export function usePageTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} · sillycat.cloud` : SITE_TITLE
  }, [pageTitle])
}
