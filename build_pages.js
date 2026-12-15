// Generates one static, crawlable copy of the app per tool and info page, plus sitemap.xml.
// Run after editing index.html:  node build_pages.js
const fs=require('fs');
const BASE='https://code-ravi007.github.io/toolbloom/';
const src=fs.readFileSync('index.html','utf8');
const m=src.match(/var TOOLS=\[([\s\S]*?)\n\];\nvar PANELS/);
const TOOLS=new Function('return ['+m[1]+']')().filter(t=>t.panel);
const INFO=[['about','About Toolbloom','Learn what Toolbloom is: free online photo and social media tools that run in your browser with no sign-up.'],
['faq','Frequently asked questions','Answers about Toolbloom: pricing, privacy, supported browsers, sample photos and how to request a tool.'],
['contact','Contact Toolbloom','Request a tool or report a bug for Toolbloom on GitHub.'],
['privacy','Privacy Policy','Toolbloom does not upload your photos and does not use cookies or analytics.'],
['terms','Terms of Use','Terms for using Toolbloom, the free online photo and social media tools.'],
['cookies','Cookies and tracking','Toolbloom uses no cookies, advertising or analytics.']];
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const urls=[BASE];
function make(id,title,desc,ld){
  let h=src;
  const url=BASE+id+'/';
  const rep=(re,to)=>{if(!re.test(h))throw new Error('no match '+re);h=h.replace(re,()=>to)};
  rep(/<title>[^<]*<\/title>/,'<title>'+esc(title)+' | Toolbloom</title>');
  rep(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+esc(desc)+'">');
  rep(/<link rel="canonical" href="[^"]*">/,'<link rel="canonical" href="'+url+'">');
  rep(/<link rel="icon" href="favicon.svg"/,'<link rel="icon" href="../favicon.svg"');
  rep(/<link rel="manifest" href="manifest.webmanifest">/,'<link rel="manifest" href="../manifest.webmanifest">');
  rep(/<link rel="apple-touch-icon" href="icon-192.png">/,'<link rel="apple-touch-icon" href="../icon-192.png">');
  rep(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="'+esc(title)+' | Toolbloom">');
  rep(/<meta property="og:description" content="[^"]*">/,'<meta property="og:description" content="'+esc(desc)+'">');
  rep(/<meta property="og:url" content="[^"]*">/,'<meta property="og:url" content="'+url+'">');
  rep(/<meta name="twitter:title" content="[^"]*">/,'<meta name="twitter:title" content="'+esc(title)+' | Toolbloom">');
  rep(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'<script type="application/ld+json">'+JSON.stringify(ld)+'</script>\n<script>if(!location.hash)history.replaceState(null,"","#'+id+'");</script>');
  fs.mkdirSync(id,{recursive:true});fs.writeFileSync(id+'/index.html',h);urls.push(url);
}
TOOLS.forEach(t=>make(t.id,t.h1,t.lead+' Free, no sign-up, runs in your browser.',{"@context":"https://schema.org","@type":"WebApplication","name":t.title,"url":BASE+t.id+'/',"description":t.lead,"applicationCategory":"MultimediaApplication","operatingSystem":"Any (web browser)","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}));
INFO.forEach(p=>make(p[0],p[1],p[2],{"@context":"https://schema.org","@type":"WebPage","name":p[1],"url":BASE+p[0]+'/',"description":p[2]}));
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n');
fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\nSitemap: '+BASE+'sitemap.xml\n');
console.log('generated',urls.length-1,'pages');
