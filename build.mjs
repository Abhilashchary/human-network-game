import {mkdirSync,readFileSync as read,writeFileSync as write} from 'node:fs'
const txt=file=>read(file,'utf8');
const f=(fam,file,w)=>"@font-face{font-family:"+fam+";font-weight:"+w+";src:url(data:font/woff;base64,"+read("fonts/"+file+".woff").toString("base64")+") format('woff');font-display:swap}"
const font=f('Space','SpaceGrotesk_700Bold',700)+f('DM','DMSans_400Regular',400)+f('DM','DMSans_700Bold',700)
const js=['engine','cases','council','workshop','judge','icons','sky','app'].map(n=>txt('src/'+n+'.js')).join('\n');
const licenses=['space-grotesk','dm-sans'].map(n=>txt('fonts/'+n+'-OFL.txt')).join('\n')
mkdirSync('dist', {recursive:true})
write('dist/index.html',`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#080b13">
<title>Human Network · Pass &amp; Play</title>
<meta name="description" content="Ten cooperative conversation games for 2 to 20 people around one device.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='10' fill='%230b1019'/%3E%3Cpath d='M8 11L20 5L32 11V27L20 35L8 27ZM8 11L32 27M32 11L8 27M20 5V35' stroke='%2363f0dd' stroke-width='2.5' fill='none'/%3E%3C/svg%3E">
<style>${font}\n${txt('src/style.css')}</style></head><body>
<div id="app"></div><dialog id="modal" aria-labelledby="dialog-title"></dialog><div id="toast" role="status"></div>
<noscript>Please enable JavaScript to play Human Network.</noscript>
<!-- ${licenses} -->
<script>'use strict';(()=>{\n${js}\n})();</script></body></html>`)
