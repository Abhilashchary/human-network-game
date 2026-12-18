const shapes={
 logo:'<path d="M6 13 24 3l18 10v22L24 45 6 35zM6 13l18 11 18-11M24 24v21M6 35l18-11V3m0 21 18 11"/><g fill="currentColor" stroke="#090e17" stroke-width="1.2">'+[[6,13],[24,3],[42,13],[42,35],[24,45],[6,35],[24,24]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4.5"/>').join('')+'</g>',
 links:'<circle cx="24" cy="8" r="5"/><circle cx="9" cy="33" r="5"/><circle cx="39" cy="33" r="5"/><circle cx="24" cy="25" r="4"/><path d="M19 10Q8 14 8 28m21-18q11 4 11 18M13 36q11 9 22 0M24 13v8m-10 9 6-3m8 0 6 3"/>',
 scale:'<path d="M24 5v36m-9 1h18M6 14l18-5 18 5M11 13 3 30h16zm26 0-8 17h16zM3 30c3 8 13 8 16 0m10 0c3 8 13 8 16 0"/><circle cx="24" cy="9" r="3" fill="#201c31"/>',
 brain:'<path d="M24 10c-1-9-13-7-13 1-5 1-7 6-5 11-5 4-3 12 2 13-1 8 12 13 16 5 5 8 16 3 16-5 6-1 7-10 2-13 2-5 0-10-5-11 0-8-12-10-13-1v30M11 11q1 6 6 5m-9 19q-1-6 5-8m-7-5 4 1m6 14q1-7 8-6m-8-11q4 1 3 5m18-14-5 5v4m10 2h-7l-5 5m10 8-5-5h-5m-6 4h5l3 4"/><g fill="currentColor" stroke="none"><circle cx="32" cy="20" r="2.4"/><circle cx="30" cy="27" r="2.4"/><circle cx="32" cy="38" r="2.4"/><circle cx="36" cy="22" r="2"/></g>',
 talk:'<path d="M33 19c0 7.3-6.7 13-15 13-2 0-3.8-.3-5.5-.9L4 34l2.6-7C4.4 24.8 3 22 3 19 3 11.8 9.7 6 18 6s15 5.8 15 13Z"/><path d="M35.5 17C42 19 45 23.8 45 29c0 3-1.3 5.9-3.8 8.1L44 44l-8.5-3.1C27 43 20 40 17.3 35"/><path d="M11.5 19h.2m6.2 0h.2m6.2 0h.2" stroke-width="3.5"/>',
 print:'<path d="M8 14C15 2 32 1 40 14M4 25C6 9 23 5 34 13c5 3 8 10 9 16M5 32c4-4 1-13 12-17 12-5 21 3 21 16l2 6M9 37c6-7 2-14 10-17 8-3 14 1 14 10 0 4 1 9 3 11M14 40c7-7 2-16 10-16 5 0 4 7 5 12l2 8M19 44c5-6 4-10 5-14m0 11 1 3"/>',
 mask:'<path d="M3 12c7-1 15 0 21 5 6-5 14-6 21-5 0 14-4 24-13 24-4 0-5-5-8-5s-4 5-8 5C7 36 3 26 3 12Z"/><path d="M10 20q6-1 10 6-9 1-10-6Zm28 0q-6-1-10 6 9 1 10-6Z"/><path d="M24 6v4m-9-5 2 4m16-4-2 4"/>',
 planet:'<path d="M8.4 28a16 16 0 0 1 27-15M40 23a16 16 0 0 1-27 12"/><path d="M36.5 13c13-1.7 9 5.6-9 14S-3 38 6 26.5M9 29c13-2 24-8 27-12"/><circle cx="40" cy="6" r="2.6"/><path d="M5 7v6m-3-3h6"/>',
 spiral:'<path d="M24 24c3-4 7 1 3 5C22 34 14 28 16 21c2-8 14-10 19 0 6 12-9 22-20 15C1 27 10 8 24 8c11 0 19 9 18 19-1 9-8 16-17 17M4 27c-1-6 0-10 3-14M13 6c4-3 10-4 16-3M7 34q4 7 12 9"/><path d="m39 4 1.5 4.5L45 10l-4.5 1.5L39 16l-1.5-4.5L33 10l4.5-1.5Z" fill="currentColor" stroke="none"/>',
 network:'<circle cx="24" cy="24" r="5"/>'+arr(6,i=>'<g transform="rotate('+i*60+' 24 24)"><circle cx="24" cy="6" r="3.8"/><path d="M24 10v9m4-11 8 5"/></g>').join(''),
 bulb:'<path d="M18 35c0-8-8-8-8-18a14 14 0 0 1 28 0c0 10-8 10-8 18zM19 40h10m-8 4h6M24 34V23m-5-4 5 5 5-5M5 12l-3-1m3 12-3 1m41-12 3-1m-3 12 3 1"/>'
};
const small={
 history:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6m3-3v5l3 2"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.1 2.8Q12 12.5 12 14m0 3h.01" />',
 gear:'<path d="m10 2-.6 2.2-2 .9-2.2-.9-2.3 4L4.6 10v3.7l-1.7 1.9 2.3 4 2.2-.9 2 .9.6 2.4h4l.6-2.4 2-.9 2.2.9 2.3-4-1.7-1.9V10l1.7-1.8-2.3-4-2.2.9-2-.9L14 2Z"/><circle cx="12" cy="12" r="3.5"/>',
 players:'<circle cx="9" cy="8" r="3.3"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1m-1-15a3.4 3.4 0 0 1 0 6.5m3 3c2 1 3 2 3 5"/>',
 device:'<rect x="5.5" y="2" width="13" height="20" rx="2.5"/><path d="M11 18.5h2"/>',
 infinity:'<path d="M12 12C9 8 8 7 6 7 0 7 0 17 6 17c4 0 8-10 12-10 6 0 6 10 0 10-2 0-3-1-6-5Z"/>',
 dice:'<g transform="rotate(-13 12 12)"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path stroke-width="2.7" d="M8 8h.01M16 16h.01M8 16h.01M16 8h.01M12 12h.01"/></g>',
 right:'<path d="m9 6 6 6-6 6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5L20 6"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 lock:'<rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 5v2"/>',
 tune:'<path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 save:'<path d="M6 3h10l5 5v13H3V3Zm1 0v6h9V3M7 21v-7h10v7"/>',
 sparkle:'<path d="M10 3l2.3 6.7L19 12l-6.7 2.3L10 21l-2.3-6.7L1 12l6.7-2.3ZM19 2v6m-3-3h6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 download:'<path d="M12 2v14m-5-5 5 5 5-5M3 17v4h18v-4"/>'
};
function icon(name,size=20){
 const large=!!shapes[name];
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="'+(large?'0 0 48 48':'0 0 24 24')+'" fill="none" stroke="currentColor" stroke-width="'+(name==='logo'?2.7:large?2.25:1.85)+'" stroke-linecap="round" stroke-linejoin="round">'+(shapes[name]||small[name])+'</svg>'
}
