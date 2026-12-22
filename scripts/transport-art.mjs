// Pairs of devices and the input or data that moves between them.
import {escapeHTML} from './html.mjs';
const symbols={
 phone:'M-15-26h30v52h-30z M-4 19h8',
 pc:'M-29-21h58v36h-58z M0 15v8 M-13 23h26',
 folder:'M-28-18h23l7 7h26v33h-56z M-28-7h56',
 game:'M-22-16Q-28-15-30 12T-13 20L-6 12H6L13 20Q32 32 29 8T18-16Z M-19-2h12 M-13-8v12 M11 3h1 M19-5h1',
 keys:'M-32-17h64v34h-64z M-23-8h1m8 0h1m8 0h1m8 0h1m8 0h1m8 0h1 M-23 0h1m8 0h1m8 0h1m8 0h1m8 0h1m8 0h1 M-14 9h28',
 music:'M-10 14V-17L20-23V9 M-10 14a9 7 0 1 1-18 0a9 7 0 1 1 18 0 M20 9a9 7 0 1 1-18 0a9 7 0 1 1 18 0',
 globe:'M0-25a25 25 0 1 1 0 50a25 25 0 1 1 0-50 M0-25Q-24 0 0 25Q24 0 0-25 M-24 0h48'
};
const routes={
 casting:['pc','Windows host','phone','Android client','Selected window'],
 gaming:['game','PC game','phone','Phone controls','Video and input'],
 files:['folder','Shared folder','phone','Client','Selected files'],
 speaker:['music','Phone audio','pc','PC speaker','Bluetooth audio'],
 host:['music','Sender','phone','Receiver','App sharing'],
 join:['phone','Guest','pc','Room host','Bluetooth group'],
 keyboard:['keys','Keyboard','pc','Receiver','Bluetooth input'],
 gamepad:['game','Gamepad','pc','Receiver','Gamepad input'],
 profiles:['keys','Key mapping','game','Profile','Saved layout'],
 local:['folder','Your folders','pc','Local device','Web and FTP'],
 cloudflare:['folder','Host','globe','Browser','Cloudflare link'],
 router:['pc','Server','globe','Visitor','Router mapping'],
 webrtc:['folder','Host','globe','Browser','WebRTC channel']
};
export function transportArt(visual,id) {
 const [first,left,last,right,link]=routes[id]||routes.local;
 const node=(x,s,t)=>`<g transform="translate(${x},115)"><rect class="node" x="-53" y="-53" width="106" height="106" rx="29"/><path class="symbol" d="${symbols[s]}"/><text text-anchor="middle" y="86">${escapeHTML(t)}</text></g>`;
 return `<figure class="route-art"><svg viewBox="0 0 460 260" aria-hidden="true">
   <path class="signal-path" d="M140 115H320"/><circle fill="var(--deep)" cx="230" cy="115" r="6"/>
   ${node(88,first,left)}${node(372,last,right)}
  </svg><figcaption>${escapeHTML(link)}</figcaption></figure>`;
}
