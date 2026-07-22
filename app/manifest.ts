import { BASE_URL } from '@/lib/constants';

export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'Luis Zurro',
    short_name: 'Luis',
    description: 'Luis Zurro portfolio website',
    theme_color: '#1A85FF',
    background_color: '#171923',
    manifest_version: 2,
    display: 'standalone',
    display_override: ['window-controls-overlay'],
    scope: '/',
    start_url: '/',
    id: '/',
    categories: ['Portfolio', 'Luis Zurro'],
    version: '3.1.0',
    orientation: 'portrait',
    lang: 'en-US',
    capture_links: 'existing_client_event',
    url_handlers: [{ origin: `${BASE_URL}` }],
    prefer_related_applications: true,
    protocol_handlers: [
      {
        protocol: 'web+Nyaran',
        name: 'Open with Nyaran',
        description: 'Handles links with the nyaran protocol',
        url: '/?url=%s'
      }
    ],
    icons: [
      {
        src: '/images/icons/avatar-bg-565x565.png',
        sizes: '72x72',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/images/icons/avatar-bg-565x565.png',
        sizes: '96x96',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/images/icons/avatar-bg-565x565.png',
        sizes: '128x128',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/images/icons/avatar-bg-565x565.png',
        sizes: '144x144',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/images/icons/avatar-bg-565x565.png',
        sizes: '152x152',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/images/icons/avatar-bg-565x565.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/images/icons/avatar-bg-565x565.png',
        sizes: '384x384',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/images/icons/avatar-bg-565x565.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/images/icons/avatar-bg-565x565.png',
        sizes: '565x565',
        type: 'image/png'
      }
    ],
    screenshots: [
      {
        type: 'image/png',
        src: '/images/screenshots/screenshot-2320x1680.png',
        sizes: '2320x1680',
        form_factor: 'wide',
        label: 'Application'
      },

      {
        type: 'image/png',
        src: '/images/screenshots/screenshot-666x1184.png',
        sizes: '666x1184',
        label: 'Application'
      }
    ]
  };
}
