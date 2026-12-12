import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} · Software Engineer`,
  description:
    "Jabin Tasnim Urmy: software engineer in Luxembourg working across HPC, data and automation, and full-stack web development. MSc High Performance Computing, University of Luxembourg.",
  openGraph: {
    title: `${site.name} · Software Engineer`,
    description: site.lede,
    url: site.url,
    type: "website",
    images: ["/images/profile2.jpeg"],
  },
  icons: { icon: "/favicon.svg" },
};

/**
 * Some browser extensions (e.g. Bitdefender's "bis_skin_checked") add attributes to every element before
 * React hydrates, which React reports as a hydration mismatch. This tiny script removes those attributes
 * until the page has settled. It caps its work, so it can never loop with an extension that re-adds them.
 */
const EXTENSION_ATTRIBUTE_CLEANUP = `(function(){try{
var re=/^(bis_|__processed_)/,left=20000;
function clean(el){if(!el||!el.attributes)return;for(var i=el.attributes.length-1;i>=0;i--){var n=el.attributes[i].name;if(re.test(n)&&left-->0)el.removeAttribute(n);}}
var mo=new MutationObserver(function(list){if(left<=0){mo.disconnect();return;}
for(var k=0;k<list.length;k++){var m=list[k];
if(m.type==="attributes"){if(re.test(m.attributeName||"")&&left-->0)m.target.removeAttribute(m.attributeName);}
else{for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];if(n.nodeType===1){clean(n);var all=n.getElementsByTagName("*");for(var a=0;a<all.length;a++)clean(all[a]);}}}}});
mo.observe(document.documentElement,{attributes:true,childList:true,subtree:true});
setTimeout(function(){mo.disconnect();},8000);
}catch(e){}})();`;

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: EXTENSION_ATTRIBUTE_CLEANUP }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
