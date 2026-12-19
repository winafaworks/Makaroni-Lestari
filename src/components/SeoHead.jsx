import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://makaroni-lestari-purwokerto.vercel.app";
const DEFAULT_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const ROUTE_SEO = {
  "/": {
    title: "Makaroni Keju Lestari – Makaroni Keju Purwokerto Sejak 2012",
    description:
      "Makaroni Keju Lestari, camilan makaroni keju Purwokerto asli sejak 2012. Makaroni Purwokerto renyah & gurih 6 varian rasa. Pesan langsung lewat WhatsApp.",
    canonical: `${SITE_URL}/`,
    breadcrumbName: "Beranda",
    robots: DEFAULT_ROBOTS
  },
  "/produk": {
    title: "Varian & Harga Makaroni Keju Lestari Purwokerto (75g)",
    description:
      "Daftar lengkap 6 varian rasa Makaroni Keju Lestari Purwokerto kemasan 75g: Original Keju, Pedas Gurih, Balado, Jagung Bakar, Cokelat, dan Seledri.",
    canonical: `${SITE_URL}/produk`,
    breadcrumbName: "Varian & Harga",
    robots: DEFAULT_ROBOTS
  },
  "/kemasan-lainnya": {
    title: "Kemasan Lainnya – Makaroni Keju Purwokerto 200g, Hampers & Curah",
    description:
      "Pilihan kemasan Makaroni Purwokerto dari Makaroni Keju Lestari: kemasan 200g, goodie bag 700g, toples, hampers, bouquet wisuda, hingga curah 2kg & 5kg.",
    canonical: `${SITE_URL}/kemasan-lainnya`,
    breadcrumbName: "Kemasan Lainnya",
    robots: DEFAULT_ROBOTS
  },
  "/produk/kemasan-lainnya": {
    title: "Kemasan Lainnya – Makaroni Keju Purwokerto 200g, Hampers & Curah",
    description:
      "Pilihan kemasan Makaroni Purwokerto dari Makaroni Keju Lestari: kemasan 200g, goodie bag 700g, toples, hampers, bouquet wisuda, hingga curah 2kg & 5kg.",
    canonical: `${SITE_URL}/kemasan-lainnya`,
    breadcrumbName: "Kemasan Lainnya",
    robots: DEFAULT_ROBOTS
  },
  "/pesan": {
    title: "Pesan Makaroni Keju Lestari Purwokerto via WhatsApp",
    description:
      "Form pemesanan cepat Makaroni Keju Lestari Purwokerto langsung ke WhatsApp admin. Pilih varian makaroni keju favorit Anda tanpa ribet.",
    canonical: `${SITE_URL}/pesan`,
    breadcrumbName: "Pesan via WhatsApp",
    robots: DEFAULT_ROBOTS
  },
  "/tentang": {
    title: "Tentang Makaroni Keju Lestari – Makaroni Purwokerto Sejak 2012",
    description:
      "Mengenal kisah Makaroni Keju Lestari Purwokerto sejak 2012. Camilan makaroni keju home made higienis, renyah, tanpa pengawet, asli Banyumas.",
    canonical: `${SITE_URL}/tentang`,
    breadcrumbName: "Tentang Kami",
    robots: DEFAULT_ROBOTS
  },
  "/galeri": {
    title: "Galeri Kegiatan Makaroni Keju Lestari Purwokerto",
    description:
      "Dokumentasi kegiatan, pameran kuliner, kunjungan instansi, dan produksi Makaroni Keju Lestari Purwokerto, Banyumas.",
    canonical: `${SITE_URL}/galeri`,
    breadcrumbName: "Galeri Kegiatan",
    robots: DEFAULT_ROBOTS
  },
  "/kontak": {
    title: "Kontak & Lokasi Makaroni Keju Lestari Purwokerto",
    description:
      "Hubungi admin WhatsApp, cek jam layanan, dan temukan lokasi produksi Makaroni Keju Lestari di Purwokerto, Banyumas, Jawa Tengah.",
    canonical: `${SITE_URL}/kontak`,
    breadcrumbName: "Kontak & Lokasi",
    robots: DEFAULT_ROBOTS
  }
};

const NOT_FOUND_SEO = {
  title: "Halaman Tidak Ditemukan | Makaroni Keju Lestari",
  description:
    "Halaman yang Anda cari tidak ditemukan di website Makaroni Keju Lestari Purwokerto.",
  canonical: `${SITE_URL}/`,
  breadcrumbName: null,
  robots: "noindex, follow"
};

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertBreadcrumbJsonLd(seo, normalizedPath) {
  const scriptId = "seo-breadcrumb-jsonld";
  let script = document.getElementById(scriptId);

  if (!seo.breadcrumbName) {
    if (script) script.remove();
    return;
  }

  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Beranda",
      item: `${SITE_URL}/`
    }
  ];

  if (normalizedPath !== "/") {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: seo.breadcrumbName,
      item: seo.canonical
    });
  }

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items
  };

  if (!script) {
    script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(breadcrumbData);
}

export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname.length > 1 && pathname.endsWith("/")
        ? pathname.slice(0, -1)
        : pathname;

    const seo = ROUTE_SEO[normalizedPath] || NOT_FOUND_SEO;

    document.title = seo.title;
    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "robots", seo.robots);
    upsertCanonical(seo.canonical);

    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", seo.canonical);

    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);

    upsertBreadcrumbJsonLd(seo, normalizedPath);
  }, [pathname]);

  return null;
}
