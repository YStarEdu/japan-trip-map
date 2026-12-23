(()=>{var De={empire:"landmark-empire-484c60a4fb.bin",hakodate:"landmark-hakodate-dcf7ee0111.bin",hiroshima:"landmark-hiroshima-d45344df1f.bin",ishigaki:"landmark-ishigaki-998d39d100.bin",kagoshima:"landmark-kagoshima-cc985063a9.bin",kanazawa:"landmark-kanazawa-c244206465.bin",kyoto:"landmark-kyoto-1be4e3c210.bin",nagoya:"landmark-nagoya-21f68d3970.bin",naha:"landmark-naha-63826fd291.bin",nara:"landmark-nara-44313cde6c.bin",osaka:"landmark-osaka-2d80ab762c.bin",paris:"landmark-paris-5b21dd3dab.bin",sapporotower:"landmark-sapporotower-b365bfe2f2.bin",sensoji:"landmark-sensoji-e3c924394a.bin",shibuya:"landmark-shibuya-fbdc6a9327.bin",sky:"landmark-sky-84295dc0c0.bin",station:"landmark-station-0a1dd2e9fa.bin",toronto:"landmark-toronto-e9a59d7764.bin",tower:"landmark-tower-459255b017.bin"};var Ec={hakodate:{lat:41.7738192,lon:140.726406,yaw:1.047,azimuth:1.46,elevation:.49,half:[53,10,24],shells:[[-89,-43,42,47],[-8,0,12,22]]},nagoya:{lat:35.170891,lon:136.8828957,yaw:.401,azimuth:1.88,elevation:.54,half:[36,123,78],shells:[[-60,-79,59,83],[-53,-79,11,-11],[-10,24,32,83]]},hiroshima:{lat:34.3954686,lon:132.4535249,yaw:.14,azimuth:-1.71,elevation:.53,half:[21,13,24]},kagoshima:{lat:31.5844222,lon:130.5426134,yaw:-.157,azimuth:1.23,elevation:.48,half:[33,46,89],shells:[[-40,-92,43,95]]},naha:{lat:26.2137022,lon:127.680645,yaw:.39,azimuth:-.42,elevation:.26,half:[1.4,1.4,10.3],portrait:[1.17,1.48,1.22],display:[1.32,1.6,2.89],sidewalk:9.2,shells:[]},ishigaki:{lat:24.3371922,lon:124.1554831,yaw:.134,azimuth:.5,elevation:.56,half:[68,5,30],shells:[[-69,-29,69,30],[-17,-32,18,-17]]}};function $n(i){return Object.hasOwn(Ec,i)?Ec[i]:null}function Cc(i){let t=$n(i.model);return t?{...i,lat:t.lat,lon:t.lon,pin:i}:i}function Rc(i,t,e){let n=Math.cos(i.yaw),s=Math.sin(i.yaw);return Math.abs(t*n-e*s)<i.half[0]+3&&Math.abs(t*s+e*n)<i.half[2]+3}function Xr(i,t,e,n,s,r=!1){let a=Math.tan(s*Math.PI/360)/e,o=Math.max(96,t-n.left-n.right)*.87*a,l=Math.max(96,e-n.top-n.bottom)*.81*a,c=i.azimuth-i.yaw,h=Math.sin(c),f=Math.cos(c),u=Math.sin(i.elevation),d=Math.cos(i.elevation),[g,_,m]=(r?i.display:i.portrait)||i.half,p=0;for(let y of[-g,g])for(let b of[-m,m])for(let A of[-_,_]){let S=y*h+b*f;p=Math.max(p,S*d+A*u+Math.max(Math.abs(y*f-b*h)/o,Math.abs(A*d-S*u)/l))}return p}function Pc(i,t){let e=i.attributes.position;function n(s){for(let r=0;r<e.count;r++)e.setZ(r,e.getZ(r)+Math.sign(e.getZ(r))*s);e.needsUpdate=!0,i.computeBoundingBox(),i.computeBoundingSphere()}return n(1.35-t),()=>n(t-1.35)}var Ic={Landmark:["\u5730\u6A19","\u30E9\u30F3\u30C9\u30DE\u30FC\u30AF","\uBA85\uC18C","Site","Monumento","Wahrzeichen","Ponto tur\xEDstico"],"This device cannot open 3D.":["\u6B64\u88DD\u7F6E\u7121\u6CD5\u986F\u793A 3D\u3002","\u3053\u306E\u7AEF\u672B\u3067\u306F3D\u8868\u793A\u304C\u3067\u304D\u307E\u305B\u3093\u3002","\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D\uB97C \uD45C\uC2DC\uD560 \uC218 \uC5C6\uC5B4\uC694.","Cet appareil ne peut pas afficher la 3D.","Este dispositivo no admite 3D.","Dieses Ger\xE4t unterst\xFCtzt keine 3D-Ansicht.","Este dispositivo n\xE3o exibe imagens em 3D."],"Drag to orbit. Pinch or scroll to zoom.":["\u62D6\u66F3\u65CB\u8F49\uFF0C\u96D9\u6307\u6216\u6EFE\u8F2A\u7E2E\u653E\u3002","\u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u3001\u30D4\u30F3\u30C1\u304B\u30B9\u30AF\u30ED\u30FC\u30EB\u3067\u62E1\u5927\u30FB\u7E2E\u5C0F\u3002","\uB4DC\uB798\uADF8\uD574 \uD68C\uC804\uD558\uACE0 \uB450 \uC190\uAC00\uB77D\uC774\uB098 \uD720\uB85C \uD655\uB300\xB7\uCD95\uC18C\uD558\uC138\uC694.","Glissez pour pivoter. Pincez ou utilisez la molette pour zoomer.","Arrastra para girar. Usa dos dedos o la rueda para acercar o alejar.","Zum Drehen ziehen, zum Zoomen zwei Finger oder Mausrad verwenden.","Arraste para girar. Use dois dedos ou a roda do mouse para ajustar o zoom."],Place:["\u5730\u9EDE","\u5834\u6240","\uC7A5\uC18C","Lieu","Lugar","Ort","Lugar"],"Street detail unavailable.":["\u66AB\u6642\u7121\u6CD5\u8F09\u5165\u5468\u908A\u5730\u5716","\u5468\u8FBA\u5730\u56F3\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093","\uAC70\uB9AC \uC9C0\uB3C4\uB97C \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC5B4\uC694","Plan indisponible","Mapa no disponible","Stra\xDFenkarte nicht verf\xFCgbar","Mapa indispon\xEDvel"],"Still loading this place\u2026":["\u4ECD\u5728\u8F09\u5165\u6B64\u8655\u8857\u5340\u2026","\u5468\u8FBA\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026","\uC8FC\uBCC0\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\u2026","Chargement en cours\u2026","Cargando la zona\u2026","Ladevorgang dauert an\u2026","Carregando a \xE1rea\u2026"],Retry:["\u91CD\u8A66","\u518D\u8A66\u884C","\uB2E4\uC2DC \uC2DC\uB3C4","R\xE9essayer","Reintentar","Erneut versuchen","Tentar novamente"],"Drawing the neighbourhood\u2026":["\u6B63\u5728\u7E6A\u88FD\u8857\u5340\u2026","\u8857\u4E26\u307F\u3092\u63CF\u753B\u4E2D\u2026","\uAC70\uB9AC \uADF8\uB9AC\uB294 \uC911\u2026","Affichage du quartier\u2026","Dibujando el barrio\u2026","Viertel wird dargestellt\u2026","Desenhando o bairro\u2026"],"Street coverage ends at 85\xB0":["\u8857\u5340\u8CC7\u6599\u50C5\u6DB5\u84CB\u5357\u5317\u7DEF 85\xB0 \u4EE5\u5167","\u7DEF\u5EA685\xB0\u3092\u8D85\u3048\u308B\u5730\u57DF\u306F\u5BFE\u8C61\u5916\u3067\u3059","\uC704\uB3C4 85\xB0\uAE4C\uC9C0\uB9CC \uC9C0\uC6D0\uD569\uB2C8\uB2E4","Couverture limit\xE9e \xE0 85\xB0 de latitude","Cobertura hasta los 85\xB0 de latitud","Abdeckung bis 85\xB0 Breite","Cobertura at\xE9 85\xB0 de latitude"],"Tap the ground to place your pin.":["\u8F15\u89F8\u5730\u9762\u653E\u7F6E\u6A19\u8A18\u3002","\u5730\u9762\u3092\u30BF\u30C3\u30D7\u3057\u3066\u30D4\u30F3\u3092\u7F6E\u304D\u307E\u3059\u3002","\uC9C0\uBA74\uC744 \uB20C\uB7EC \uD540\uC744 \uB193\uC73C\uC138\uC694.","Touchez le sol pour placer un rep\xE8re.","Toca el suelo para colocar un marcador.","Tippe auf den Boden, um einen Punkt zu setzen.","Toque no ch\xE3o para marcar um ponto."],"Dropped pin":["\u5DF2\u6A19\u8A18\u7684\u4F4D\u7F6E","\u6307\u5B9A\u5730\u70B9","\uC9C0\uC815\uD55C \uC704\uCE58","Rep\xE8re plac\xE9","Punto marcado","Markierter Ort","Local marcado"],"City view":["\u57CE\u5E02\u666F\u89C0","\u8857\u4E26\u307F","\uB3C4\uC2DC \uC804\uACBD","Vue de la ville","Vista de la ciudad","Stadtansicht","Vista da cidade"]},xf={tokyo:["\u6771\u4EAC\u5854","\u6771\u4EAC\u30BF\u30EF\u30FC","\uB3C4\uCFC4 \uD0C0\uC6CC","Tour de Tokyo","Torre de Tokio","Tokyo Tower","Torre de T\xF3quio"],sky:["\u6771\u4EAC\u6674\u7A7A\u5854","\u6771\u4EAC\u30B9\u30AB\u30A4\u30C4\u30EA\u30FC","\uB3C4\uCFC4 \uC2A4\uCE74\uC774\uD2B8\uB9AC"],osaka:["\u5927\u962A\u57CE","\u5927\u962A\u57CE","\uC624\uC0AC\uCE74\uC131","Ch\xE2teau d\u2019Osaka","Castillo de Osaka","Burg Osaka","Castelo de Osaka"],kyoto:["\u6771\u5BFA\u4E94\u91CD\u5854","\u6771\u5BFA\u4E94\u91CD\u5854","\uB3C4\uC9C0 \uC624\uCE35\uD0D1","Pagode du T\u014D-ji","Pagoda de T\u014D-ji","Pagode des T\u014D-ji","Pagode de T\u014D-ji"],nara:["\u8208\u798F\u5BFA","\u8208\u798F\u5BFA","\uACE0\uD6C4\uCFE0\uC9C0"],kanazawa:["\u91D1\u6FA4\u57CE","\u91D1\u6CA2\u57CE","\uAC00\uB098\uC790\uC640\uC131","Ch\xE2teau de Kanazawa","Castillo de Kanazawa","Burg Kanazawa","Castelo de Kanazawa"],fujikawaguchiko:["\u6CB3\u53E3\u6E56\u7AD9","\u6CB3\u53E3\u6E56\u99C5","\uAC00\uC640\uAD6C\uCE58\uCF54\uC5ED","Gare de Kawaguchiko","Estaci\xF3n de Kawaguchiko","Bahnhof Kawaguchiko","Esta\xE7\xE3o de Kawaguchiko"],fukuoka:["\u535A\u591A\u7AD9","\u535A\u591A\u99C5","\uD558\uCE74\uD0C0\uC5ED","Gare de Hakata","Estaci\xF3n de Hakata","Bahnhof Hakata","Esta\xE7\xE3o de Hakata"],sapporo:["\u672D\u5E4C\u96FB\u8996\u5854","\u3055\u3063\u307D\u308D\u30C6\u30EC\u30D3\u5854","\uC0BF\uD3EC\uB85C TV \uD0C0\uC6CC","Tour TV de Sapporo","Torre de TV de Sapporo","Fernsehturm Sapporo","Torre de TV de Sapporo"],sendai:["\u4ED9\u53F0\u7AD9","\u4ED9\u53F0\u99C5","\uC13C\uB2E4\uC774\uC5ED","Gare de Sendai","Estaci\xF3n de Sendai","Bahnhof Sendai","Esta\xE7\xE3o de Sendai"],hakodate:["\u51FD\u9928\u7AD9","\u51FD\u9928\u99C5","\uD558\uCF54\uB2E4\uD14C\uC5ED","Gare de Hakodate","Estaci\xF3n de Hakodate","Bahnhof Hakodate","Esta\xE7\xE3o de Hakodate"],nagoya:["\u540D\u53E4\u5C4B\u7AD9","\u540D\u53E4\u5C4B\u99C5","\uB098\uACE0\uC57C\uC5ED","Gare de Nagoya","Estaci\xF3n de Nagoya","Bahnhof Nagoya","Esta\xE7\xE3o de Nagoya"],hiroshima:["\u548C\u5E73\u7D00\u5FF5\u516C\u5712","\u5E73\u548C\u8A18\u5FF5\u516C\u5712","\uD3C9\uD654\uAE30\uB150\uACF5\uC6D0","Parc du M\xE9morial de la Paix de Hiroshima","Parque Memorial de la Paz de Hiroshima","Friedenspark Hiroshima","Parque Memorial da Paz de Hiroshima"],kagoshima:["\u9E7F\u5152\u5CF6\u4E2D\u592E\u7AD9","\u9E7F\u5150\u5CF6\u4E2D\u592E\u99C5","\uAC00\uACE0\uC2DC\uB9C8\uCD94\uC624\uC5ED"],naha:["\u570B\u969B\u901A","\u56FD\u969B\u901A\u308A","\uAD6D\uC81C\uAC70\uB9AC"],ishigaki:["\u77F3\u57A3\u6E2F","\u77F3\u57A3\u6E2F","\uC774\uC2DC\uAC00\uD0A4\uD56D","Port d\u2019Ishigaki","Puerto de Ishigaki","Hafen Ishigaki","Porto de Ishigaki"],paris:["\u827E\u83F2\u723E\u9435\u5854","\u30A8\u30C3\u30D5\u30A7\u30EB\u5854","\uC5D0\uD3A0\uD0D1","Tour Eiffel","Torre Eiffel","Eiffelturm","Torre Eiffel"],toronto:["\u52A0\u62FF\u5927\u570B\u5BB6\u96FB\u8996\u5854","CN\u30BF\u30EF\u30FC","CN \uD0C0\uC6CC","Tour CN","Torre CN","CN Tower","Torre CN"],sensoji:["\u6DFA\u8349\u5BFA","\u6D45\u8349\u5BFA","\uC13C\uC18C\uC9C0"],shibuya:["\u6F80\u8C37\u5929\u7A7A","\u6E0B\u8C37\u30B9\u30AB\u30A4","\uC2DC\uBD80\uC57C \uC2A4\uCE74\uC774"],station:["\u6771\u4EAC\u7AD9","\u6771\u4EAC\u99C5","\uB3C4\uCFC4\uC5ED","Gare de Tokyo","Estaci\xF3n de Tokio","Bahnhof Tokio","Esta\xE7\xE3o de T\xF3quio"],empire:["\u5E1D\u570B\u5927\u5EC8","\u30A8\u30F3\u30D1\u30A4\u30A2\u30FB\u30B9\u30C6\u30FC\u30C8\u30FB\u30D3\u30EB","\uC5E0\uD30C\uC774\uC5B4 \uC2A4\uD14C\uC774\uD2B8 \uBE4C\uB529"]};function Yr(i,t,e){return e==="zh"?t[4]:xf[i]?.[["zh-Hant","ja","ko","fr","es","de","pt"].indexOf(e)]||t[3]}var qr=i=>String(i||"").normalize("NFKD").replace(/[\p{M}\s.·・’'’-]/gu,"").toLowerCase();function Lc(i,t,e,n){let s=t.pin||t;if(Math.hypot(...n(s))>1)return!1;if(i.id===t.id||i.model===t.model)return!0;let r=qr(i.name);return/^[+−-]?\d+(?:\.\d+)?[,; ]\s*[+−-]?\d+(?:\.\d+)?$/.test(i.name)?!0:!!r&&([t.name,e[3],e[4]].some(a=>qr(a)===r)||["zh-Hant","ja","ko","fr","es","de","pt"].some(a=>qr(Yr(t.id,e,a))===r))}var Dc=i=>i.model==="kasai"||/^(?:tokyosealifepark|kasaiaquarium|葛西(?:臨海|临海)?水族[館馆園园])$/u.test(qr(i.name));function Nc(i,t){let[e,n]=t(i),s=Math.hypot(e,n),r=$n(i.model);return r?Rc(r,e,n):i.model==="toronto"?s<18:i.model==="station"?Math.abs(e*.932+n*.362)<28&&Math.abs(n*.932-e*.362)<168:i.model==="empire"?Math.abs(e*.874+n*.486)<69&&Math.abs(n*.874-e*.486)<34:i.model==="kanazawa"?s<88:i.model==="sapporotower"?s<26:s<i.radius+5}var Ei={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Un={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uh=0,bl=1,fh=2;var ki=1,dh=2,Ls=3,Ci=0,We=1,ke=2,Vi=0,Ds=1,Gi=2,Al=3,wl=4,ph=5;var Hi=100,mh=101,gh=102,xh=103,vh=104,_h=200,yh=201,Mh=202,Sh=203,Tl=204,El=205,bh=206,Ah=207,wh=208,Th=209,Eh=210,Ch=211,Rh=212,Ph=213,Ih=214,_a=0,ya=1,Ma=2,Ms=3,Sa=4,ba=5,Aa=6,wa=7,Sr=0,Lh=1,Dh=2,Zn=0,Cl=1,Rl=2,Pl=3,Il=4,Ll=5,Dl=6,Nl=7;var Ul=300,Wi=301,Ns=302,Ka=303,ja=304,Ss=1e3,Hn=1001,Ta=1002,$e=1003,Nh=1004;var br=1005;var qe=1006,Qa=1007;var yn=1008;var fn=1009,Fl=1010,Ol=1011,Us=1012,$a=1013,Fn=1014,En=1015,On=1016,to=1017,eo=1018,Xi=1020,Bl=35902,zl=35899,kl=1021,Vl=1022,Bn=1023,ai=1026,hi=1027,Ri=1028,no=1029,Jn=1030,io=1031;var so=1033,Ar=33776,wr=33777,Tr=33778,Er=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37488,po=37489,Cr=37490,mo=37491,go=37808,xo=37809,vo=37810,_o=37811,yo=37812,Mo=37813,So=37814,bo=37815,Ao=37816,wo=37817,To=37818,Eo=37819,Co=37820,Ro=37821,Po=36492,Io=36494,Lo=36495,Do=36283,No=36284,Rr=36285,Uo=36286;var tr=2300,Ea=2301,xa=2302,pl=2303,ml=2400,gl=2401,xl=2402;var Uh=3200;var Pr=0,Fh=1,ui="",gn="srgb",er="srgb-linear",nr="linear",we="srgb";var va=7680;var Oh=519,Bh=512,zh=513,kh=514,Gl=515,Vh=516,Gh=517,Hl=518,Wl=519,Hh=35044;var Xl="300 es",Tn=2e3,bs=2001;function vf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wh(){let i=ir("canvas");return i.style.display="block",i}var Uc={},As=null;function Yl(...i){let t="THREE."+i.shift();As?As("log",t,...i):console.log(t,...i)}function Xh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Xh(i);let t="THREE."+i.shift();if(As)As("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Xh(i);let t="THREE."+i.shift();if(As)As("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function js(...i){let t=i.join(" ");t in Uc||(Uc[t]=!0,Kt(...i))}function Yh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qh={[_a]:_a,[Ma]:Aa,[Sa]:Sa,[Ms]:ba,[ya]:ya,[Aa]:Ma,[wa]:wa,[ba]:Ms},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fc=1234567,Qs=Math.PI/180,ws=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function ql(i,t){return(i%t+t)%t}function yf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mf(i,t,e){return i!==t?(e-i)/(t-i):0}function $s(i,t,e){return(1-e)*i+e*t}function Sf(i,t,e,n){return $s(i,t,1-Math.exp(-e*n))}function bf(i,t=1){return t-Math.abs(ql(i,t*2)-t)}function Af(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function wf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ef(i,t){return i+Math.random()*(t-i)}function Cf(i){return i*(.5-Math.random())}function Rf(i){i!==void 0&&(Fc=i);let t=Fc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pf(i){return i*Qs}function If(i){return i*ws}function Lf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Df(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zh(i,t){if(t.constructor===Float32Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Jh(i,t){if(t.constructor===Float32Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Yi={DEG2RAD:Qs,RAD2DEG:ws,generateUUID:Fs,clamp:fe,euclideanModulo:ql,mapLinear:yf,inverseLerp:Mf,lerp:$s,damp:Sf,pingpong:bf,smoothstep:Af,smootherstep:wf,randInt:Tf,randFloat:Ef,randFloatSpread:Cf,seededRandom:Rf,degToRad:Pf,radToDeg:If,isPowerOfTwo:Lf,ceilPowerOfTwo:Df,floorPowerOfTwo:Zl,setQuaternionFromProperEuler:Nf,normalize:Jh,denormalize:Zh},tc=class tc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tc.prototype.isVector2=!0;var jt=tc,hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*_;m<0&&(u=-u,d=-d,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);p=Math.sin(p*y)/b,o=Math.sin(o*y)/b,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+_*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ec=class ec{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ec.prototype.isVector3=!0;var G=ec,Zo=new G,Oc=new hn,nc=class nc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],b=s[4],A=s[7],S=s[2],E=s[5],x=s[8];return r[0]=a*_+o*y+l*S,r[3]=a*m+o*b+l*E,r[6]=a*p+o*A+l*x,r[1]=c*_+h*y+f*S,r[4]=c*m+h*b+f*E,r[7]=c*p+h*A+f*x,r[2]=u*_+d*y+g*S,r[5]=u*m+d*b+g*E,r[8]=u*p+d*A+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nc.prototype.isMatrix3=!0;var ee=nc,Jo=new ee,Bc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:nr,toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var ge=Uf();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=ir("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ff=0,Ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ko(s[a].image)):r.push(Ko(s[a]))}else r=Ko(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Of=0,jo=new G,un=class i extends Nn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=qe,a=yn,o=Bn,l=fn,c=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Fs(),this.name="",this.source=new Ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Ul;un.DEFAULT_ANISOTROPY=1;var ic=class ic{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,A=(d+1)/2,S=(p+1)/2,E=(h+u)/4,x=(f+_)/4,w=(g+m)/4;return b>A&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=x/n):A>S?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=E/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ic.prototype.isVector4=!0;var Oe=ic,Ra=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ts(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sr=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ja=class Ja{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ja().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bf,t,zf)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),mi.crossVectors(n,pn),mi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),mi.crossVectors(n,pn)),mi.normalize(),Zr.crossVectors(pn,mi),s[0]=mi.x,s[4]=Zr.x,s[8]=pn.x,s[1]=mi.y,s[5]=Zr.y,s[9]=pn.y,s[2]=mi.z,s[6]=Zr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],b=n[7],A=n[11],S=n[15],E=s[0],x=s[4],w=s[8],O=s[12],I=s[1],L=s[5],H=s[9],K=s[13],R=s[2],B=s[6],U=s[10],z=s[14],q=s[3],k=s[7],Z=s[11],et=s[15];return r[0]=a*E+o*I+l*R+c*q,r[4]=a*x+o*L+l*B+c*k,r[8]=a*w+o*H+l*U+c*Z,r[12]=a*O+o*K+l*z+c*et,r[1]=h*E+f*I+u*R+d*q,r[5]=h*x+f*L+u*B+d*k,r[9]=h*w+f*H+u*U+d*Z,r[13]=h*O+f*K+u*z+d*et,r[2]=g*E+_*I+m*R+p*q,r[6]=g*x+_*L+m*B+p*k,r[10]=g*w+_*H+m*U+p*Z,r[14]=g*O+_*K+m*z+p*et,r[3]=y*E+b*I+A*R+S*q,r[7]=y*x+b*L+A*B+S*k,r[11]=y*w+b*H+A*U+S*Z,r[15]=y*O+b*K+A*z+S*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15],y=l*d-c*u,b=o*d-c*f,A=o*u-l*f,S=a*d-c*h,E=a*u-l*h,x=a*f-o*h;return e*(_*y-m*b+p*A)-n*(g*y-m*S+p*E)+s*(g*b-_*S+p*x)-r*(g*A-_*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=e*o-n*a,b=e*l-s*a,A=e*c-r*a,S=n*l-s*o,E=n*c-r*o,x=s*c-r*l,w=h*_-f*g,O=h*m-u*g,I=h*p-d*g,L=f*m-u*_,H=f*p-d*_,K=u*p-d*m,R=y*K-b*H+A*L+S*I-E*O+x*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/R;return t[0]=(o*K-l*H+c*L)*B,t[1]=(s*H-n*K-r*L)*B,t[2]=(_*x-m*E+p*S)*B,t[3]=(u*E-f*x-d*S)*B,t[4]=(l*I-a*K-c*O)*B,t[5]=(e*K-s*I+r*O)*B,t[6]=(m*A-g*x-p*b)*B,t[7]=(h*x-u*A+d*b)*B,t[8]=(a*H-o*I+c*w)*B,t[9]=(n*I-e*H-r*w)*B,t[10]=(g*E-_*A+p*y)*B,t[11]=(f*A-h*E-d*y)*B,t[12]=(o*O-a*L-l*w)*B,t[13]=(e*L-n*O+s*w)*B,t[14]=(_*b-g*S-m*y)*B,t[15]=(h*S-f*b+u*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,_=a*h,m=a*f,p=o*f,y=l*c,b=l*h,A=l*f,S=n.x,E=n.y,x=n.z;return s[0]=(1-(_+p))*S,s[1]=(d+A)*S,s[2]=(g-b)*S,s[3]=0,s[4]=(d-A)*E,s[5]=(1-(u+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+b)*x,s[9]=(m-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/o,f=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,e.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Tn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===bs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Tn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===bs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ja.prototype.isMatrix4=!0;var _e=Ja,os=new G,Pn=new _e,Bf=new G(0,0,0),zf=new G(1,1,1),mi=new G,Zr=new G,pn=new G,kc=new _e,Vc=new hn,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kf=0,Gc=new G,ls=new hn,ti=new _e,Jr=new G,Xs=new G,Vf=new G,Gf=new hn,Hc=new G(1,0,0),Wc=new G(0,1,0),Xc=new G(0,0,1),Yc={type:"added"},Hf={type:"removed"},cs={type:"childadded",child:null},Qo={type:"childremoved",child:null},ze=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Wn,n=new hn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new ee}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Wc,t)}rotateZ(t){return this.rotateOnAxis(Xc,t)}translateOnAxis(t,e){return Gc.copy(t).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Wc,t)}translateZ(t){return this.translateOnAxis(Xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Xs,Jr,this.up):ti.lookAt(Jr,Xs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(ti),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yc),cs.child=t,this.dispatchEvent(cs),cs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hf),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yc),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ze.DEFAULT_UP=new G(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wf={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function $o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=ql(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$o(a,r,t+1/3),this.g=$o(a,r,t),this.b=$o(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return ge.workingToColorSpace(nn.copy(this),t),Math.round(fe(nn.r*255,0,255))*65536+Math.round(fe(nn.g*255,0,255))*256+Math.round(fe(nn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=gn){ge.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Kr);let n=$s(gi.h,Kr.h,e),s=$s(gi.s,Kr.s,e),r=$s(gi.l,Kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Yt;Yt.NAMES=Kh;var rr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ar=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new G,ei=new G,tl=new G,ni=new G,hs=new G,us=new G,qc=new G,el=new G,nl=new G,il=new G,sl=new Oe,rl=new Oe,al=new Oe,yi=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ei.subVectors(n,e),tl.subVectors(t,e);let a=In.dot(In),o=In.dot(ei),l=In.dot(tl),c=ei.dot(ei),h=ei.dot(tl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),al.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(al,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ei.subVectors(t,e),In.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),In.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;hs.subVectors(s,n),us.subVectors(r,n),el.subVectors(t,n);let l=hs.dot(el),c=us.dot(el);if(l<=0&&c<=0)return e.copy(n);nl.subVectors(t,s);let h=hs.dot(nl),f=us.dot(nl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(hs,a);il.subVectors(t,r);let d=hs.dot(il),g=us.dot(il);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(us,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return qc.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(qc,o);let p=1/(m+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Qr.subVectors(this.max,Ys),fs.subVectors(t.a,Ys),ds.subVectors(t.b,Ys),ps.subVectors(t.c,Ys),xi.subVectors(ds,fs),vi.subVectors(ps,ds),Ni.subVectors(fs,ps);let e=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-Ni.z,Ni.y,xi.z,0,-xi.x,vi.z,0,-vi.x,Ni.z,0,-Ni.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-Ni.y,Ni.x,0];return!ol(e,fs,ds,ps,Qr)||(e=[1,0,0,0,1,0,0,0,1],!ol(e,fs,ds,ps,Qr))?!1:($r.crossVectors(xi,vi),e=[$r.x,$r.y,$r.z],ol(e,fs,ds,ps,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new G,new G,new G,new G,new G,new G,new G,new G],Ln=new G,jr=new Xn,fs=new G,ds=new G,ps=new G,xi=new G,vi=new G,Ni=new G,Ys=new G,Qr=new G,$r=new G,Ui=new G;function ol(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);let o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new G,ta=new jt,Xf=0,Pe=class extends Nn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jh(t,this.array)}};var or=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lr=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yf=new Xn,qs=new G,ll=new G,oi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(ll)),this.expandByPoint(qs.copy(t.center).sub(ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qf=0,wn=new _e,cl=new ze,ms=new G,mn=new Xn,Zs=new Xn,Qe=new G,Fe=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vf(t)?lr:or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(mn.min,Zs.min),mn.expandByPoint(Qe),Qe.addVectors(mn.max,Zs.max),mn.expandByPoint(Qe)):(mn.expandByPoint(Zs.min),mn.expandByPoint(Zs.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qe.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(t,c),Qe.add(ms)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new G,l[O]=new G;let h=new G,f=new G,u=new G,d=new jt,g=new jt,_=new jt,m=new G,p=new G;function y(O,I,L){c[O]=c[I]=c[L]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,O),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,L),f.sub(h),u.sub(h),g.sub(d),_.sub(d);let H=1/(g.x*_.y-_.x*g.y);isFinite(H)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(H),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(H),o[O].add(m),o[I].add(m),o[L].add(m),l[O].add(p),l[I].add(p),l[L].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let O=0,I=b.length;O<I;++O){let L=b[O],H=L.start,K=L.count;for(let R=H,B=H+K;R<B;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let A=new G,S=new G,E=new G,x=new G;function w(O){E.fromBufferAttribute(s,O),x.copy(E);let I=o[O];A.copy(I),A.sub(E.multiplyScalar(E.dot(I))).normalize(),S.crossVectors(x,I);let H=S.dot(l[O])<0?-1:1;a.setXYZW(O,A.x,A.y,A.z,H)}for(let O=0,I=n.count;O<I;++O)c[O]&&w(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Pe(u,h,f)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hl=new G,Zf=new G,Jf=new ee,ln=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hl.subVectors(n,e).cross(Zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jf.getNormalMatrix(t),s=this.coplanarPoint(hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kf=0,Yn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Ds,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=El,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new G,ul=new G,ea=new G,na=new G,Mi=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ul.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),na.copy(this.origin).sub(ul);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ea),o=na.dot(this.direction),l=-na.dot(ea),c=na.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ul).addScaledVector(ea,u),d}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,_=e.y-a.y,m=e.z-a.z,p=n.x-a.x,y=n.y-a.y,b=n.z-a.z,A=Math.abs(l),S=Math.abs(c),E=Math.abs(h),x,w,O,I,L,H,K,R,B,U,z,q;if(A>=S&&A>=E?(O=l,H=f,B=g,q=p,l>=0?(x=c,w=h,I=u,L=d,K=_,R=m,U=y,z=b):(x=h,w=c,I=d,L=u,K=m,R=_,U=b,z=y)):S>=E?(O=c,H=u,B=_,q=y,c>=0?(x=h,w=l,I=d,L=f,K=m,R=g,U=b,z=p):(x=l,w=h,I=f,L=d,K=g,R=m,U=p,z=b)):(O=h,H=d,B=m,q=b,h>=0?(x=l,w=c,I=f,L=u,K=g,R=_,U=p,z=y):(x=c,w=l,I=u,L=f,K=_,R=g,U=y,z=p)),O===0)return null;let k=x/O,Z=w/O,et=1/O,tt=I-k*H,ut=L-Z*H,V=K-k*B,at=R-Z*B,dt=U-k*q,It=z-Z*q,ct=dt*at-It*V,Bt=tt*It-ut*dt,de=V*ut-at*tt;if(s){if(ct<0||Bt<0||de<0)return null}else if((ct<0||Bt<0||de<0)&&(ct>0||Bt>0||de>0))return null;let Ot=ct+Bt+de;if(Ot===0)return null;let pe=et*(ct*H+Bt*B+de*q);return(Ot>0?pe<0:pe>0)?null:this.at(pe/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ia=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Sr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zc=new _e,Fi=new Mi,ia=new oi,Jc=new G,sa=new G,ra=new G,aa=new G,fl=new G,oa=new G,Kc=new G,la=new G,Ve=class extends ze{constructor(t=new Fe,e=new Ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){oa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(fl.fromBufferAttribute(f,t),a?oa.addScaledVector(fl,h):oa.addScaledVector(fl.sub(e),h))}e.add(oa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(ia.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(ia,Jc)===null||Fi.origin.distanceToSquared(Jc)>(t.far-t.near)**2))&&(Zc.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let A=y,S=b;A<S;A+=3){let E=o.getX(A),x=o.getX(A+1),w=o.getX(A+2);s=ca(this,p,t,n,c,h,f,E,x,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=o.getX(m),b=o.getX(m+1),A=o.getX(m+2);s=ca(this,a,t,n,c,h,f,y,b,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let A=y,S=b;A<S;A+=3){let E=A,x=A+1,w=A+2;s=ca(this,p,t,n,c,h,f,E,x,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=m,b=m+1,A=m+2;s=ca(this,a,t,n,c,h,f,y,b,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jf(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ci,o),l===null)return null;la.copy(o),la.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,sa),i.getVertexPosition(l,ra),i.getVertexPosition(c,aa);let h=jf(i,t,e,n,sa,ra,aa,Kc);if(h){let f=new G;yi.getBarycoord(Kc,sa,ra,aa,f),s&&(h.uv=yi.getInterpolatedAttribute(s,o,l,c,f,new jt)),r&&(h.uv1=yi.getInterpolatedAttribute(r,o,l,c,f,new jt)),a&&(h.normal=yi.getInterpolatedAttribute(a,o,l,c,f,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};yi.getNormal(sa,ra,aa,u.normal),h.face=u,h.barycoord=f}return h}var li=class extends un{constructor(t=null,e=1,n=1,s,r,a,o,l,c=$e,h=$e,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new _e,jc=new _e,ha=[],Qc=new Xn,Qf=new _e,Js=new Ve,Ks=new oi,vn=class extends Ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Qc.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Qc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Ks.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),jc.multiplyMatrices(n,gs),Js.matrixWorld=jc,Js.raycast(t,ha);for(let a=0,o=ha.length;a<o;a++){let l=ha[a];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(s*this.count),s,this.count,Ri,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oi=new oi,$f=new jt(.5,.5),ua=new G,Si=class{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],b=r[13],A=r[14],S=r[15];if(s[0].setComponents(c-a,d-h,p-g,S-y).normalize(),s[1].setComponents(c+a,d+h,p+g,S+y).normalize(),s[2].setComponents(c+o,d+f,p+_,S+b).normalize(),s[3].setComponents(c-o,d-f,p-_,S-b).normalize(),n)s[4].setComponents(l,u,m,A).normalize(),s[5].setComponents(c-l,d-u,p-m,S-A).normalize();else if(s[4].setComponents(c-l,d-u,p-m,S-A).normalize(),e===Tn)s[5].setComponents(c+l,d+u,p+m,S+A).normalize();else if(e===bs)s[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);let e=$f.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$c=new _e,La=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix($c,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Da=class extends Yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},th=new _e,vl=new Mi,fa=new oi,da=new G,hr=class extends ze{constructor(t=new Fe,e=new Da){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;th.copy(s).invert(),vl.copy(t.ray).applyMatrix4(th);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,_=d;g<_;g++){let m=c.getX(g);da.fromBufferAttribute(f,m),eh(da,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,_=d;g<_;g++)da.fromBufferAttribute(f,g),eh(da,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eh(i,t,e,n,s,r,a){let o=vl.distanceSqToPoint(i);if(o<e){let l=new G;vl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ur=class extends un{constructor(t=[],e=Wi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ci=class extends un{constructor(t,e,n=Fn,s,r,a,o=$e,l=$e,c,h=ai,f=1){if(h!==ai&&h!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fr=class extends ci{constructor(t,e=Fn,n=Wi,s,r,a=$e,o=$e,l,c=ai){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dr=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bi=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(f,2));function g(_,m,p,y,b,A,S,E,x,w,O){let I=A/x,L=S/w,H=A/2,K=S/2,R=E/2,B=x+1,U=w+1,z=0,q=0,k=new G;for(let Z=0;Z<U;Z++){let et=Z*L-K;for(let tt=0;tt<B;tt++){let ut=tt*I-H;k[_]=ut*y,k[m]=et*b,k[p]=R,c.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[p]=E>0?1:-1,h.push(k.x,k.y,k.z),f.push(tt/x),f.push(1-Z/w),z+=1}}for(let Z=0;Z<w;Z++)for(let et=0;et<x;et++){let tt=u+et+B*Z,ut=u+et+B*(Z+1),V=u+(et+1)+B*(Z+1),at=u+(et+1)+B*Z;l.push(tt,ut,at),l.push(ut,V,at),q+=6}o.addGroup(d,q,O),d+=q,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pr=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new G,h=new jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var qn=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*u-a;for(let b=0;b<c;b++){let A=b*f-r;g.push(A,-y,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let b=y+c*p,A=y+c*(p+1),S=y+1+c*(p+1),E=y+1+c*p;d.push(b,A,E),d.push(A,S,E)}this.setIndex(d),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var mr=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new G,u=new G,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],b=p/n,A=a+b*o,S=t*Math.cos(A),E=Math.sqrt(t*t-S*S),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let O=w/e,I=s+O*r;f.x=-E*Math.cos(I),f.y=S,f.z=E*Math.sin(I),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(O+x,1-b),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let b=h[p][y+1],A=h[p][y],S=h[p+1][y],E=h[p+1][y+1];(p!==0||a>0)&&d.push(b,A,E),(p!==n-1||l<Math.PI)&&d.push(A,S,E)}this.setIndex(d),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(nh(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(nh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=qi(i[e]);for(let s in n)t[s]=n[s]}return t}function nh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function td(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var jh={clone:qi,merge:rn},ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Na=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bi=class extends Yn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Yt(16777215),this.specular=new Yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Sr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sn=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Sr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ua=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gl:r=t,o=2*e-n;break;case xl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gl:a=t,l=2*n-e;break;case xl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,y=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,b=(-1-d)*m+(1.5+d)*_+.5*g,A=d*m-d*_;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+y*a[c+S]+b*a[l+S]+A*a[f+S];return r}},Ba=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},za=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ka=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=d*u+g*2,y=f[p],b=f[p+1],A=t*u+g*2,S=h[A],E=h[A+1],x=sd(n,e,y,S,s);r[g]=Qh(x,_,b,E,m)}return r}};function Qh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function id(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function sd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Qh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=id(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pa(t.settings)&&(n.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case tr:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break;case pl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pa(this.settings)&&(ih(this.settings.inTangents,t),ih(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pa(this.settings)&&(sh(this.settings.inTangents,t),sh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_f(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ih(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Ea;var wi=class extends _n{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=tr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="color";var Ga=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="number";var Ha=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},gr=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends _n{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=tr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$h=new Xa,Ya=class{constructor(t){this.manager=t!==void 0?t:$h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},vr=class extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dl=new _e,rh=new G,ah=new G,qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ah),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new G,ga=new hn,Gn=new G,_r=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ma,ga,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_i=new G,oh=new jt,lh=new jt,cn=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,oh,lh),e.subVectors(lh,oh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yr=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_l=class extends qa{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new _l}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vs=-90,_s=1,Rs=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(vs,_s,t,e);s.layers=this.layers,this.add(s);let r=new cn(vs,_s,t,e);r.layers=this.layers,this.add(r);let a=new cn(vs,_s,t,e);a.layers=this.layers,this.add(a);let o=new cn(vs,_s,t,e);o.layers=this.layers,this.add(o);let l=new cn(vs,_s,t,e);l.layers=this.layers,this.add(l);let c=new cn(vs,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Za=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jl="\\[\\]\\.:\\/",rd=new RegExp("["+jl+"]","g"),Ql="[^"+jl+"]",ad="[^"+jl.replace("\\.","")+"]",od=/((?:WC+[\/:])*)/.source.replace("WC",Ql),ld=/(WCOD+)?/.source.replace("WCOD",ad),cd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),hd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),ud=new RegExp("^"+od+ld+cd+hd+"$"),fd=["material","materials","bones","map"],yl=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rd,"")}static parseTrackName(t){let e=ud.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=yl;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iv=new Float32Array(1);var ch=new _e,Ps=class{constructor(t,e,n=0,s=1/0){this.ray=new Mi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ch.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ch),this}intersectObject(t,e=!0,n=[]){return Ml(t,this,n,e),n.sort(hh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ml(t[s],this,n,e);return n.sort(hh),n}};function hh(i,t){return i.distance-t.distance}function Ml(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ml(r[a],t,e,!0)}}var Is=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var sc=class sc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};sc.prototype.isMatrix2=!0;var Sl=sc;var Mr=class extends Nn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function $l(i,t,e,n){let s=dd(n);switch(e){case kl:return i*t;case Ri:return i*t/s.components*s.byteLength;case no:return i*t/s.components*s.byteLength;case Jn:return i*t*2/s.components*s.byteLength;case io:return i*t*2/s.components*s.byteLength;case Vl:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case so:return i*t*4/s.components*s.byteLength;case Ar:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ao:case lo:return Math.max(i,16)*Math.max(t,8)/4;case ro:case oo:return Math.max(i,8)*Math.max(t,8)/2;case co:case ho:case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case Cr:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Po:case Io:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Do:case No:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rr:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dd(i){switch(i){case fn:case Fl:return{byteLength:1,components:1};case Us:case Ol:case On:return{byteLength:2,components:1};case to:case eo:return{byteLength:2,components:4};case Fn:case $a:case En:return{byteLength:4,components:1};case Bl:case zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function md(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Md=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,zd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,np=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ap=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,op=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Am=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Nm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Fm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Om=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,km=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ym=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:gd,alphahash_pars_fragment:xd,alphamap_fragment:vd,alphamap_pars_fragment:_d,alphatest_fragment:yd,alphatest_pars_fragment:Md,aomap_fragment:Sd,aomap_pars_fragment:bd,batching_pars_vertex:Ad,batching_vertex:wd,begin_vertex:Td,beginnormal_vertex:Ed,bsdfs:Cd,iridescence_fragment:Rd,bumpmap_pars_fragment:Pd,clipping_planes_fragment:Id,clipping_planes_pars_fragment:Ld,clipping_planes_pars_vertex:Dd,clipping_planes_vertex:Nd,color_fragment:Ud,color_pars_fragment:Fd,color_pars_vertex:Od,color_vertex:Bd,common:zd,defaultnormal_vertex:kd,displacementmap_pars_vertex:Vd,displacementmap_vertex:Gd,emissivemap_fragment:Hd,emissivemap_pars_fragment:Wd,colorspace_fragment:Xd,colorspace_pars_fragment:Yd,envmap_fragment:qd,envmap_common_pars_fragment:Zd,envmap_pars_fragment:Jd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:op,envmap_vertex:jd,fog_vertex:Qd,fog_pars_vertex:$d,fog_fragment:tp,fog_pars_fragment:ep,gradientmap_pars_fragment:np,lightmap_pars_fragment:ip,lights_lambert_fragment:sp,lights_lambert_pars_fragment:rp,lights_pars_begin:ap,lights_toon_fragment:lp,lights_toon_pars_fragment:cp,lights_phong_fragment:hp,lights_phong_pars_fragment:up,lights_physical_fragment:fp,lights_physical_pars_fragment:dp,lights_fragment_begin:pp,lights_fragment_maps:mp,lights_fragment_end:gp,lightprobes_pars_fragment:xp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:yp,logdepthbuf_vertex:Mp,map_fragment:Sp,map_pars_fragment:bp,map_particle_fragment:Ap,map_particle_pars_fragment:wp,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:Cp,morphcolor_vertex:Rp,morphnormal_vertex:Pp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Lp,normal_fragment_begin:Dp,normal_fragment_maps:Np,normal_pars_fragment:Up,normal_pars_vertex:Fp,normal_vertex:Op,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Gp,opaque_fragment:Hp,packing:Wp,premultiplied_alpha_fragment:Xp,project_vertex:Yp,dithering_fragment:qp,dithering_pars_fragment:Zp,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:Kp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:$p,shadowmask_pars_fragment:tm,skinbase_vertex:em,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:am,tonemapping_fragment:om,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:fm,uv_vertex:dm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:xm,backgroundCube_frag:vm,cube_vert:_m,cube_frag:ym,depth_vert:Mm,depth_frag:Sm,distance_vert:bm,distance_frag:Am,equirect_vert:wm,equirect_frag:Tm,linedashed_vert:Em,linedashed_frag:Cm,meshbasic_vert:Rm,meshbasic_frag:Pm,meshlambert_vert:Im,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Nm,meshnormal_vert:Um,meshnormal_frag:Fm,meshphong_vert:Om,meshphong_frag:Bm,meshphysical_vert:zm,meshphysical_frag:km,meshtoon_vert:Vm,meshtoon_frag:Gm,points_vert:Hm,points_frag:Wm,shadow_vert:Xm,shadow_frag:Ym,sprite_vert:qm,sprite_frag:Zm},Rt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},jn={basic:{uniforms:rn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:rn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:rn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:rn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:rn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:rn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:rn([Rt.points,Rt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:rn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:rn([Rt.common,Rt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:rn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:rn([Rt.sprite,Rt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:rn([Rt.common,Rt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:rn([Rt.lights,Rt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};jn.physical={uniforms:rn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Fo={r:0,b:0,g:0},Jm=new _e,Su=new ee;Su.set(-1,0,0,0,1,0,0,0,1);function Km(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let A=y.backgroundBlurriness>0;b=t.get(b,A)}return b}function g(y){let b=!1,A=d(y);A===null?m(a,o):A&&A.isColor&&(m(A,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,b){let A=d(b);A&&A.isCubeTexture?(c===void 0&&(c=new Ve(new bi(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:qi(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(b.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Su),c.material.toneMapped=ge.getTransfer(A.colorSpace)!==we,(h!==A||f!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ve(new qn(2,2),new Ze({name:"BackgroundMaterial",uniforms:qi(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ge.getTransfer(A.colorSpace)!==we,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(Fo,Kl(i)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:_,dispose:p}}function jm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,H,K,R,B){let U=!1,z=f(L,R,K,H);r!==z&&(r=z,c(r.object)),U=d(L,R,K,B),U&&g(L,R,K,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,A(L,H,K,R),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,H,K,R){let B=R.wireframe===!0,U=n[H.id];U===void 0&&(U={},n[H.id]=U);let z=L.isInstancedMesh===!0?L.id:0,q=U[z];q===void 0&&(q={},U[z]=q);let k=q[K.id];k===void 0&&(k={},q[K.id]=k);let Z=k[B];return Z===void 0&&(Z=u(l()),k[B]=Z),Z}function u(L){let H=[],K=[],R=[];for(let B=0;B<e;B++)H[B]=0,K[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:K,attributeDivisors:R,object:L,attributes:{},index:null}}function d(L,H,K,R){let B=r.attributes,U=H.attributes,z=0,q=K.getAttributes();for(let k in q)if(q[k].location>=0){let et=B[k],tt=U[k];if(tt===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),et===void 0||et.attribute!==tt||tt&&et.data!==tt.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function g(L,H,K,R){let B={},U=H.attributes,z=0,q=K.getAttributes();for(let k in q)if(q[k].location>=0){let et=U[k];et===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(et=L.instanceColor));let tt={};tt.attribute=et,et&&et.data&&(tt.data=et.data),B[k]=tt,z++}r.attributes=B,r.attributesNum=z,r.index=R}function _(){let L=r.newAttributes;for(let H=0,K=L.length;H<K;H++)L[H]=0}function m(L){p(L,0)}function p(L,H){let K=r.newAttributes,R=r.enabledAttributes,B=r.attributeDivisors;K[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),B[L]!==H&&(i.vertexAttribDivisor(L,H),B[L]=H)}function y(){let L=r.newAttributes,H=r.enabledAttributes;for(let K=0,R=H.length;K<R;K++)H[K]!==L[K]&&(i.disableVertexAttribArray(K),H[K]=0)}function b(L,H,K,R,B,U,z){z===!0?i.vertexAttribIPointer(L,H,K,B,U):i.vertexAttribPointer(L,H,K,R,B,U)}function A(L,H,K,R){_();let B=R.attributes,U=K.getAttributes(),z=H.defaultAttributeValues;for(let q in U){let k=U[q];if(k.location>=0){let Z=B[q];if(Z===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let et=Z.normalized,tt=Z.itemSize,ut=t.get(Z);if(ut===void 0)continue;let V=ut.buffer,at=ut.type,dt=ut.bytesPerElement,It=at===i.INT||at===i.UNSIGNED_INT||Z.gpuType===$a;if(Z.isInterleavedBufferAttribute){let ct=Z.data,Bt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,de=Z.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Ot=0;Ot<k.locationSize;Ot++)p(k.location+Ot,ct.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<k.locationSize;Ot++)m(k.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Ot=0;Ot<k.locationSize;Ot++)b(k.location+Ot,tt/k.locationSize,at,et,Bt*dt,(de+tt/k.locationSize*Ot)*dt,It)}else{if(Z.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)p(k.location+ct,Z.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ct=0;ct<k.locationSize;ct++)m(k.location+ct);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ct=0;ct<k.locationSize;ct++)b(k.location+ct,tt/k.locationSize,at,et,tt*dt,tt/k.locationSize*ct*dt,It)}}else if(z!==void 0){let et=z[q];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(k.location,et);break;case 3:i.vertexAttrib3fv(k.location,et);break;case 4:i.vertexAttrib4fv(k.location,et);break;default:i.vertexAttrib1fv(k.location,et)}}}}y()}function S(){O();for(let L in n){let H=n[L];for(let K in H){let R=H[K];for(let B in R){let U=R[B];for(let z in U)h(U[z].object),delete U[z];delete R[B]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let H=n[L.id];for(let K in H){let R=H[K];for(let B in R){let U=R[B];for(let z in U)h(U[z].object),delete U[z];delete R[B]}}delete n[L.id]}function x(L){for(let H in n){let K=n[H];for(let R in K){let B=K[R];if(B[L.id]===void 0)continue;let U=B[L.id];for(let z in U)h(U[z].object),delete U[z];delete B[L.id]}}}function w(L){for(let H in n){let K=n[H],R=L.isInstancedMesh===!0?L.id:0,B=K[R];if(B!==void 0){for(let U in B){let z=B[U];for(let q in z)h(z[q].object),delete z[q];delete B[U]}delete K[R],Object.keys(K).length===0&&delete n[H]}}}function O(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Qm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $m(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Bn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fn&&x!==En&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:A,maxSamples:S,samples:E}}function tg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ln,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,b=y*4,A=p.clippingState||null;l.value=A,A=h(g,u,b,d);for(let S=0;S!==b;++S)A[S]=e[S];p.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,A=d;b!==_;++b,A+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Dr=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new bi(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Vi});r.uniforms.tEquirect.value=e;let a=new Ve(s,r),o=e.minFilter;return e.minFilter===yn&&(e.minFilter=qe),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},tu=256,eg=3,ng=20,bu=256,Au=16,ig=3,sg=new G,rg=new Yt,Bo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new Ve(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=sg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(rg));let m=new Rs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tu,Zl(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===Ns?this._setSize(t.image.length===0?tu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=eu(t,!1,!1),n=Math.log2(t)-eg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Wi||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ag(),this._integrationMaterial=og());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Au);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ig)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function eu(i,t,e){return new Dr(i,{minFilter:yn,generateMipmaps:t,type:On,colorSpace:er,depthBuffer:e})}function Nr(i,t,e){return new Ze({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:We,blending:Vi,depthTest:!1,depthWrite:!1})}function ag(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function og(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Au}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lg(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ng}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function nu(){return Nr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function iu(){return Nr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ka||d===ja)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Dr(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Ka||d===ja,_=d===Wi||d===Ns;if(g||_){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Bo(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Bo(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Ka?u.mapping=Wi:d===ja&&(u.mapping=Ns),u}function l(u){let d=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&js("WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,b=m.count>=65535?lr:or,A=new b(Math.ceil(y/3)*6,1),S=A.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,O=0;w<y;w+=3){let I=x[w+0],L=x[w+1],H=x[w+2];S[O++]=I,S[O++]=L,S[O++]=L,S[O++]=H,S[O++]=H,S[O++]=I}}else{p=m.version;for(let x=0,w=0;x<y;x+=3){let O=x+0,I=x+1,L=x+2;S[w++]=O,S[w++]=I,S[w++]=I,S[w++]=L,S[w++]=L,S[w++]=O}}A.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,A)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function fg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pg(i,t,e){let n=new WeakMap,s=new Oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let O=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let A=o.attributes.position.count*b,S=1;A>t.maxTextureSize&&(S=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let E=new Float32Array(A*S*4*f),x=new sr(E,A,S,f);x.type=En,x.needsUpdate=!0;let w=b*4;for(let I=0;I<f;I++){let L=m[I],H=p[I],K=y[I],R=A*S*4*I;for(let B=0;B<L.count;B++){let U=B*w;d===!0&&(s.fromBufferAttribute(L,B),E[R+U+0]=s.x,E[R+U+1]=s.y,E[R+U+2]=s.z,E[R+U+3]=0),g===!0&&(s.fromBufferAttribute(H,B),E[R+U+4]=s.x,E[R+U+5]=s.y,E[R+U+6]=s.z,E[R+U+7]=0),_===!0&&(s.fromBufferAttribute(K,B),E[R+U+8]=s.x,E[R+U+9]=s.y,E[R+U+10]=s.z,E[R+U+11]=K.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new jt(A,S)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function mg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var gg={[Cl]:"LINEAR_TONE_MAPPING",[Rl]:"REINHARD_TONE_MAPPING",[Pl]:"CINEON_TONE_MAPPING",[Il]:"ACES_FILMIC_TONE_MAPPING",[Dl]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Ll]:"CUSTOM_TONE_MAPPING"};function xg(i,t,e,n,s,r){let a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Fe;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let f=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ve(h,f),d=new yr(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,y=null,b=[],A=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),l!==null&&l.setSize(S,E);for(let x=0;x<b.length;x++){let w=b[x];w.setSize&&w.setSize(S,E)}},this.setEffects=function(S){b=S,A=b.length>0&&b[0].isRenderPass===!0;let E=a.width,x=a.height;b.length>0&&o===null&&(o=new xn(E,x,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new xn(E,x,{type:On,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(O=>O.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new ci(E,x),r===!0&&(c.format=hi,c.type=Xi)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let O=0;O<b.length;O++){let I=b[O];I.setSize&&I.setSize(E,x),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,E){if(m||S.toneMapping===Zn&&b.length===0)return!1;if(y=E,E!==null){let x=E.width,w=E.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return A===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Zn,!0},this.hasRenderPass=function(){return A},this.end=function(S,E){S.toneMapping=p,m=!0;let x=a,w=o;for(let O=0;O<b.length;O++){let I=b[O];I.enabled!==!1&&(I.render(S,w,x,E),I.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,f.defines={},ge.getTransfer(g)===we&&(f.defines.SRGB_TRANSFER="");let O=gg[_];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(y),S.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var wu=new un,Tu=new ci(1,1),Eu=new fr(1),Cu=new sr,Ru=new Pa,Pu=new ur,su=[],ru=[],au=new Float32Array(16),ou=new Float32Array(9),lu=new Float32Array(4);function Bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=ru[t];e===void 0&&(e=new Int32Array(t),ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),Ke(e,n)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;ou.set(n),i.uniformMatrix3fv(this.addr,!1,ou),Ke(e,n)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;au.set(n),i.uniformMatrix4fv(this.addr,!1,au),Ke(e,n)}}function wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Vo(i){return i.version===0&&(i.compareFunction=Wl,i.needsUpdate=!0),i}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vo(Tu):r=wu,e.setTexture2D(t||r,s)}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ru,s)}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vo(Eu):r=Pu,e.setTextureCube(t||r,s)}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cu,s)}function Og(i){switch(i){case 5126:return vg;case 35664:return _g;case 35665:return yg;case 35666:return Mg;case 35674:return Sg;case 35675:return bg;case 35676:return Ag;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Pg;case 36295:return Ig;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Fg}}function Bg(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){let e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function kg(i,t){let e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function Vg(i,t){let e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Gg(i,t){let e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hg(i,t){let e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wg(i,t){let e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xg(i,t){i.uniform1iv(this.addr,t)}function Yg(i,t){i.uniform2iv(this.addr,t)}function qg(i,t){i.uniform3iv(this.addr,t)}function Zg(i,t){i.uniform4iv(this.addr,t)}function Jg(i,t){i.uniform1uiv(this.addr,t)}function Kg(i,t){i.uniform2uiv(this.addr,t)}function jg(i,t){i.uniform3uiv(this.addr,t)}function Qg(i,t){i.uniform4uiv(this.addr,t)}function $g(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vo(Tu):a=wu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function t0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ru,r[a])}function e0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vo(Eu):a=Pu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function n0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cu,r[a])}function i0(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Vg;case 35674:return Gg;case 35675:return Hg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return Yg;case 35668:case 35672:return qg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return n0}}var oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}},lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i0(e.type)}},cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function cu(i,t){i.seq.push(t),i.map[t.id]=t}function s0(i,t,e){let n=i.name,s=n.length;for(rc.lastIndex=0;;){let r=rc.exec(n),a=rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cu(e,c===void 0?new oc(o,i,t):new lc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new cc(o),cu(e,f)),e=f}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);s0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function hu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var r0=37297,a0=0;function o0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var uu=new ee;function l0(i){ge._getMatrix(uu,ge.workingColorSpace,i);let t=`mat3( ${uu.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case nr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+o0(i.getShaderSource(t),o)}else return r}function c0(i,t){let e=l0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h0={[Cl]:"Linear",[Rl]:"Reinhard",[Pl]:"Cineon",[Il]:"ACESFilmic",[Dl]:"AgX",[Nl]:"Neutral",[Ll]:"Custom"};function u0(i,t){let e=h0[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new G;function f0(){ge.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function p0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Lr(i){return i!==""}function du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(g0,x0)}function x0(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hc(e)}var v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(v0,_0)}function _0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var y0={[ki]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function M0(i){return y0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S0={[Ns]:"ENVMAP_MODE_REFRACTION"};function b0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A0={[Sr]:"ENVMAP_BLENDING_MULTIPLY",[Lh]:"ENVMAP_BLENDING_MIX",[Dh]:"ENVMAP_BLENDING_ADD"};function w0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A0[i.combine]||"ENVMAP_BLENDING_NONE"}function T0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=M0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b0(e),f=w0(e),u=d0(e),d=p0(r),g=s.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Lr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Lr).join(`
`),m.length>0&&(m+=`
`)):(_=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),m=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ce.tonemapping_pars_fragment:"",e.toneMapping!==Zn?u0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,c0("linearToOutputTexel",e.outputColorSpace),f0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),a=hc(a),a=du(a,e),a=pu(a,e),o=hc(o),o=du(o,e),o=pu(o,e),a=mu(a),o=mu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+_+a,b=p+m+o,A=hu(s,s.VERTEX_SHADER,y),S=hu(s,s.FRAGMENT_SHADER,b);s.attachShader(g,A),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(A)||"",K=s.getShaderInfoLog(S)||"",R=L.trim(),B=H.trim(),U=K.trim(),z=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,S);else{let k=fu(s,A,"vertex"),Z=fu(s,S,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+k+`
`+Z)}else R!==""?Kt("WebGLProgram: Program Info Log:",R):(B===""||U==="")&&(q=!1);q&&(I.diagnostics={runnable:z,programLog:R,vertexShader:{log:B,prefix:_},fragmentShader:{log:U,prefix:m}})}s.deleteShader(A),s.deleteShader(S),x=new Os(s,g),w=m0(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,r0)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=S,this}var E0=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fc(t),e.set(t,n)),n}},fc=class{constructor(t){this.id=E0++,this.code=t,this.usedTimes=0}};function C0(i){return i===Jn||i===Cr||i===Rr}function R0(i,t,e,n,s,r){let a=new Es,o=new uc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,O,I,L,H){let K=I.fog,R=L.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||B,U),q=u[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let Z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=Z!==void 0?Z.length:0,tt=0;R.morphAttributes.position!==void 0&&(tt=1),R.morphAttributes.normal!==void 0&&(tt=2),R.morphAttributes.color!==void 0&&(tt=3);let ut,V,at,dt;if(q){let Et=jn[q];ut=Et.vertexShader,V=Et.fragmentShader}else{ut=x.vertexShader,V=x.fragmentShader;let Et=o.getVertexShaderStage(x),Me=o.getFragmentShaderStage(x);o.update(x,Et,Me),at=Et.id,dt=Me.id}let It=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,de=L.isBatchedMesh===!0,Ot=!!x.map,pe=!!x.matcap,mt=!!z,Lt=mt&&z.isPMREMTexture===!0,kt=!!x.aoMap,lt=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,Ft=!!x.normalMap,Ne=!!x.displacementMap,xe=!!x.emissiveMap,ie=!!x.metalnessMap,ve=!!x.roughnessMap,Xe=x.anisotropy>0,N=x.clearcoat>0,Ee=x.diffuseRoughness>0,ye=x.dispersion>0,Ae=x.retroreflectivity>0,wt=x.iridescence>0,Ce=x.sheen>0,Zt=x.transmission>0,Wt=Xe&&!!x.anisotropyMap,T=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,X=N&&!!x.clearcoatRoughnessMap,ht=Ee&&!!x.diffuseRoughnessMap,rt=wt&&!!x.iridescenceMap,vt=wt&&!!x.iridescenceThicknessMap,_t=Ce&&!!x.sheenColorMap,it=Ce&&!!x.sheenRoughnessMap,st=!!x.specularMap,gt=!!x.specularColorMap,P=!!x.specularIntensityMap,$=Zt&&!!x.transmissionMap,nt=Zt&&!!x.thicknessMap,St=!!x.gradientMap,xt=!!x.alphaMap,yt=x.alphaTest>0,Ht=!!x.alphaHash,se=!!x.extensions,pt=Zn;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Xt=Lt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,re={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:ut,fragmentShader:V,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:dt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:de,batchingColor:de&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:pe,envMap:mt,envMapMode:mt&&z.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?Xt.length-1:null,envMapSize:Lt?Xt[0].width:null,aoMap:kt,lightMap:lt,bumpMap:Dt,normalMap:Ft,displacementMap:Ne,emissiveMap:xe,normalMapObjectSpace:Ft&&x.normalMapType===Fh,normalMapTangentSpace:Ft&&x.normalMapType===Pr,packedNormalMap:Ft&&x.normalMapType===Pr&&C0(x.normalMap.format),metalnessMap:ie,roughnessMap:ve,anisotropy:Xe,anisotropyMap:Wt,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:X,diffuseRoughness:Ee,diffuseRoughnessMap:ht,dispersion:ye,retroreflection:Ae,iridescence:wt,iridescenceMap:rt,iridescenceThicknessMap:vt,sheen:Ce,sheenColorMap:_t,sheenRoughnessMap:it,specularMap:st,specularColorMap:gt,specularIntensityMap:P,transmission:Zt,transmissionMap:$,thicknessMap:nt,gradientMap:St,opaque:x.transparent===!1&&x.blending===Ds&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:yt,alphaHash:Ht,combine:x.combine,mapUv:Ot&&d(x.map.channel),aoMapUv:kt&&d(x.aoMap.channel),lightMapUv:lt&&d(x.lightMap.channel),bumpMapUv:Dt&&d(x.bumpMap.channel),normalMapUv:Ft&&d(x.normalMap.channel),displacementMapUv:Ne&&d(x.displacementMap.channel),emissiveMapUv:xe&&d(x.emissiveMap.channel),metalnessMapUv:ie&&d(x.metalnessMap.channel),roughnessMapUv:ve&&d(x.roughnessMap.channel),anisotropyMapUv:Wt&&d(x.anisotropyMap.channel),clearcoatMapUv:T&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(x.sheenRoughnessMap.channel),specularMapUv:st&&d(x.specularMap.channel),specularColorMapUv:gt&&d(x.specularColorMap.channel),specularIntensityMapUv:P&&d(x.specularIntensityMap.channel),transmissionMapUv:$&&d(x.transmissionMap.channel),thicknessMapUv:nt&&d(x.thicknessMap.channel),alphaMapUv:xt&&d(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ft||Xe),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Ot||xt),fog:!!K,useFog:x.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&Ft===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:tt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:H.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:xe&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ke,flipSided:x.side===We,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)w.push(O),w.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(m(w,x),p(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=u[x.type],O;if(w){let I=jn[w];O=jh.clone(I.uniforms)}else O=x.uniforms;return O}function b(x,w){let O=h.get(w);return O!==void 0?++O.usedTimes:(O=new T0(i,w,x,s),c.push(O),h.set(w,O)),O}function A(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:A,releaseShaderCache:S,programs:c,dispose:E}}function P0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,_,m,p){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=g,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=m,y.group=p),t++,y}function l(u,d,g,_,m,p,y){y.reversedDepth===!0&&(m=-m);let b=o(u,d,g,_,m,p);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(u,d,g,_,m,p){let y=o(u,d,g,_,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||I0),n.length>1&&n.sort(d||xu),s.length>1&&s.sort(d||xu)}function f(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function L0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new vu,i.set(n,[a])):s>=r.length?(a=new vu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function D0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Yt};break;case"SpotLight":e={position:new G,direction:new G,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function N0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var U0=0;function F0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function O0(i){let t=new D0,e=N0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new _e,a=new _e;function o(c){let h=0,f=0,u=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,y=0,b=0,A=0,S=0,E=0,x=0,w=0,O=0,I=0;c.sort(F0);for(let H=0,K=c.length;H<K;H++){let R=c[H],B=R.color,U=R.intensity,z=R.distance,q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Jn?q=R.shadow.map.texture:q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=B.r*U,f+=B.g*U,u+=B.b*U;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],U);I++}else if(R.isSunLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,et=e.get(R);et.shadowIntensity=Z.intensity,et.shadowBias=Z.bias,et.shadowNormalBias=Z.normalBias,et.shadowRadius=Z.radius,et.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=et,n.sunShadowMap[g]=q;let tt=Z.getViewportCount();for(let ut=0;ut<tt;ut++)n.sunShadowMatrix[_+ut]=Z.getMatrix(ut),n.sunShadowCascade[_+ut]=Z._cascadeData[ut];_+=tt,g++}n.sun[d]=k,d++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,et=e.get(R);et.shadowIntensity=Z.intensity,et.shadowBias=Z.bias,et.shadowNormalBias=Z.normalBias,et.shadowRadius=Z.radius,et.shadowMapSize=Z.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=R.shadow.matrix,S++}n.directional[m]=k,m++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(B).multiplyScalar(U),k.distance=z,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[y]=k;let Z=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,Z.updateMatrices(R),R.castShadow&&O++),n.spotLightMatrix[y]=Z.matrix,R.castShadow){let et=e.get(R);et.shadowIntensity=Z.intensity,et.shadowBias=Z.bias,et.shadowNormalBias=Z.normalBias,et.shadowRadius=Z.radius,et.shadowMapSize=Z.mapSize,n.spotShadow[y]=et,n.spotShadowMap[y]=q,x++}y++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(B).multiplyScalar(U),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=k,b++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let Z=R.shadow,et=e.get(R);et.shadowIntensity=Z.intensity,et.shadowBias=Z.bias,et.shadowNormalBias=Z.normalBias,et.shadowRadius=Z.radius,et.shadowMapSize=Z.mapSize,et.shadowCameraNear=Z.camera.near,et.shadowCameraFar=Z.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=R.shadow.matrix,E++}n.point[p]=k,p++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(U),k.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[A]=k,A++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==y||L.rectAreaLength!==b||L.hemiLength!==A||L.numSunShadows!==g||L.numDirectionalShadows!==S||L.numPointShadows!==E||L.numSpotShadows!==x||L.numSpotMaps!==w||L.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=p,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-O,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=I,L.sunLength=d,L.directionalLength=m,L.pointLength=p,L.spotLength=y,L.rectAreaLength=b,L.hemiLength=A,L.numSunShadows=g,L.numDirectionalShadows=S,L.numPointShadows=E,L.numSpotShadows=x,L.numSpotMaps=w,L.numLightProbes=I,n.version=U0++)}function l(c,h){let f=0,u=0,d=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let A=c[y];if(A.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(p),f++}else if(A.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(A.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(A.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(p),d++}else if(A.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function _u(i){let t=new O0(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function B0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new _u(i),t.set(s,[o])):r>=a.length?(o=new _u(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,V0=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],G0=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],yu=new _e,Ir=new G,ac=new G;function H0(i,t,e){let n=new Si,s=new jt,r=new jt,a=new Oe,o=new Ua,l=new Fa,c={},h=e.maxTextureSize,f={[Ci]:We,[We]:Ci,[ke]:ke},u=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:z0,fragmentShader:k0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ve(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ki;let p=this.type;this.render=function(E,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===dh&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ki);let O=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Vi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let K=p!==this.type;K&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(B=>B.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,B=E.length;R<B;R++){let U=E[R],z=U.shadow;if(z===void 0){Kt("WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let q=z.getFrameExtents();s.multiply(q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,z.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=k,z.map===null||K===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ls){if(U.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new xn(s.x,s.y,{format:Jn,type:On,minFilter:qe,magFilter:qe,generateMipmaps:!1}),z.map.texture.name=U.name+".shadowMap",z.map.depthTexture=new ci(s.x,s.y,En),z.map.depthTexture.name=U.name+".shadowMapDepth",z.map.depthTexture.format=ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$e,z.map.depthTexture.magFilter=$e}else U.isPointLight?(z.map=new Dr(s.x),z.map.depthTexture=new fr(s.x,Fn)):(z.map=new xn(s.x,s.y),z.map.depthTexture=new ci(s.x,s.y,Fn)),z.map.depthTexture.name=U.name+".shadowMap",z.map.depthTexture.format=ai,this.type===ki?(z.map.depthTexture.compareFunction=k?Hl:Gl,z.map.depthTexture.minFilter=qe,z.map.depthTexture.magFilter=qe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$e,z.map.depthTexture.magFilter=$e);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();U.isPointLight!==!0&&z.updateMatrices(U,w);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let tt=0;tt<Z;tt++){let ut=z.getCamera(tt);if(U.isPointLight){let V=z.camera,at=z.matrix,dt=U.distance||V.far;dt!==V.far&&(V.far=dt,V.updateProjectionMatrix()),Ir.setFromMatrixPosition(U.matrixWorld),V.position.copy(Ir),ac.copy(V.position),ac.add(V0[tt]),V.up.copy(G0[tt]),V.lookAt(ac),V.updateMatrixWorld(),at.makeTranslation(-Ir.x,-Ir.y,-Ir.z),yu.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z._frustum.setFromProjectionMatrix(yu,V.coordinateSystem,V.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(z.map),i.clear());let V=z.getViewport(tt);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),H.viewport(a)}n=z.getFrustum(tt),A(x,w,ut,U,et,this.type)}z.isPointLightShadow!==!0&&this.type===Ls&&y(z,w),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(O,I,L)};function y(E,x){let w=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new xn(s.x,s.y,{format:Jn,type:On}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,w,d,_,null)}function b(E,x,w,O){let I=null,L=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)I=L;else if(I=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=I.uuid,K=x.uuid,R=c[H];R===void 0&&(R={},c[H]=R);let B=R[K];B===void 0&&(B=I.clone(),R[K]=B,x.addEventListener("dispose",S)),I=B}if(I.visible=x.visible,I.wireframe=x.wireframe,O===Ls?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:f[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=i.properties.get(I);H.light=w}return I}function A(E,x,w,O,I,L){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Ls)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let R=t.update(E),B=E.material;if(Array.isArray(B)){let U=R.groups;for(let z=0,q=U.length;z<q;z++){let k=U[z],Z=B[k.materialIndex];if(Z&&Z.visible){let et=b(E,Z,O,L);E.onBeforeShadow(i,E,x,w,R,et,k),i.renderBufferDirect(w,null,R,et,E,k),E.onAfterShadow(i,E,x,w,R,et,k)}}}else if(B.visible){let U=b(E,B,O,L);E.onBeforeShadow(i,E,x,w,R,U,null),i.renderBufferDirect(w,null,R,U,E,null),E.onAfterShadow(i,E,x,w,R,U,null)}}let K=E.children;for(let R=0,B=K.length;R<B;R++)A(K[R],x,w,O,I,L)}function S(E){E.target.removeEventListener("dispose",S);for(let w in c){let O=c[w],I=E.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function W0(i,t){function e(){let P=!1,$=new Oe,nt=null,St=new Oe(0,0,0,0);return{setMask:function(xt){nt!==xt&&!P&&(i.colorMask(xt,xt,xt,xt),nt=xt)},setLocked:function(xt){P=xt},setClear:function(xt,yt,Ht,se,pt){pt===!0&&(xt*=se,yt*=se,Ht*=se),$.set(xt,yt,Ht,se),St.equals($)===!1&&(i.clearColor(xt,yt,Ht,se),St.copy($))},reset:function(){P=!1,nt=null,St.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,nt=null,St=null,xt=null;return{setReversed:function(yt){if($!==yt){let Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),$=yt;let se=xt;xt=null,this.setClear(se)}},getReversed:function(){return $},setTest:function(yt){yt?ct(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(yt){nt!==yt&&!P&&(i.depthMask(yt),nt=yt)},setFunc:function(yt){if($&&(yt=qh[yt]),St!==yt){switch(yt){case _a:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=yt}},setLocked:function(yt){P=yt},setClear:function(yt){xt!==yt&&(xt=yt,$&&(yt=1-yt),i.clearDepth(yt))},reset:function(){P=!1,nt=null,St=null,xt=null,$=!1}}}function s(){let P=!1,$=null,nt=null,St=null,xt=null,yt=null,Ht=null,se=null,pt=null;return{setTest:function(Xt){P||(Xt?ct(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Xt){$!==Xt&&!P&&(i.stencilMask(Xt),$=Xt)},setFunc:function(Xt,re,Et){(nt!==Xt||St!==re||xt!==Et)&&(i.stencilFunc(Xt,re,Et),nt=Xt,St=re,xt=Et)},setOp:function(Xt,re,Et){(yt!==Xt||Ht!==re||se!==Et)&&(i.stencilOp(Xt,re,Et),yt=Xt,Ht=re,se=Et)},setLocked:function(Xt){P=Xt},setClear:function(Xt){pt!==Xt&&(i.clearStencil(Xt),pt=Xt)},reset:function(){P=!1,$=null,nt=null,St=null,xt=null,yt=null,Ht=null,se=null,pt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],_=null,m=!1,p=null,y=null,b=null,A=null,S=null,E=null,x=null,w=new Yt(0,0,0),O=0,I=!1,L=null,H=null,K=null,R=null,B=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=q>=2);let Z=null,et={},tt=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),V=new Oe().fromArray(tt),at=new Oe().fromArray(ut);function dt(P,$,nt,St){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(P,yt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<nt;Ht++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D($+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let It={};It[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(Ms),Dt(!1),Ft(bl),ct(i.CULL_FACE),kt(Vi);function ct(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function de(P,$){return u[P]!==$?(i.bindFramebuffer(P,$),u[P]=$,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Ot(P,$){let nt=g,St=!1;if(P){nt=d.get($),nt===void 0&&(nt=[],d.set($,nt));let xt=P.textures;if(nt.length!==xt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ht=xt.length;yt<Ht;yt++)nt[yt]=i.COLOR_ATTACHMENT0+yt;nt.length=xt.length,St=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,St=!0);St&&i.drawBuffers(nt)}function pe(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let mt={[Hi]:i.FUNC_ADD,[mh]:i.FUNC_SUBTRACT,[gh]:i.FUNC_REVERSE_SUBTRACT};mt[xh]=i.MIN,mt[vh]=i.MAX;let Lt={[_h]:i.ZERO,[yh]:i.ONE,[Mh]:i.SRC_COLOR,[Tl]:i.SRC_ALPHA,[Eh]:i.SRC_ALPHA_SATURATE,[wh]:i.DST_COLOR,[bh]:i.DST_ALPHA,[Sh]:i.ONE_MINUS_SRC_COLOR,[El]:i.ONE_MINUS_SRC_ALPHA,[Th]:i.ONE_MINUS_DST_COLOR,[Ah]:i.ONE_MINUS_DST_ALPHA,[Ch]:i.CONSTANT_COLOR,[Rh]:i.ONE_MINUS_CONSTANT_COLOR,[Ph]:i.CONSTANT_ALPHA,[Ih]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(P,$,nt,St,xt,yt,Ht,se,pt,Xt){if(P===Vi){m===!0&&(Bt(i.BLEND),m=!1);return}if(m===!1&&(ct(i.BLEND),m=!0),P!==ph){if(P!==p||Xt!==I){if((y!==Hi||S!==Hi)&&(i.blendEquation(i.FUNC_ADD),y=Hi,S=Hi),Xt)switch(P){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",P);break}else switch(P){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",P);break}b=null,A=null,E=null,x=null,w.set(0,0,0),O=0,p=P,I=Xt}return}xt=xt||$,yt=yt||nt,Ht=Ht||St,($!==y||xt!==S)&&(i.blendEquationSeparate(mt[$],mt[xt]),y=$,S=xt),(nt!==b||St!==A||yt!==E||Ht!==x)&&(i.blendFuncSeparate(Lt[nt],Lt[St],Lt[yt],Lt[Ht]),b=nt,A=St,E=yt,x=Ht),(se.equals(w)===!1||pt!==O)&&(i.blendColor(se.r,se.g,se.b,pt),w.copy(se),O=pt),p=P,I=!1}function lt(P,$){P.side===ke?Bt(i.CULL_FACE):ct(i.CULL_FACE);let nt=P.side===We;$&&(nt=!nt),Dt(nt),P.blending===Ds&&P.transparent===!1?kt(Vi):kt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let St=P.stencilWrite;o.setTest(St),St&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),xe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Ft(P){P!==uh?(ct(i.CULL_FACE),P!==H&&(P===bl?i.cullFace(i.BACK):P===fh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),H=P}function Ne(P){P!==K&&(z&&i.lineWidth(P),K=P)}function xe(P,$,nt){P?(ct(i.POLYGON_OFFSET_FILL),(R!==$||B!==nt)&&(R=$,B=nt,a.getReversed()&&($=-$,nt=-nt),i.polygonOffset($,nt))):Bt(i.POLYGON_OFFSET_FILL)}function ie(P){P?ct(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function ve(P){P===void 0&&(P=i.TEXTURE0+U-1),Z!==P&&(i.activeTexture(P),Z=P)}function Xe(P,$,nt){nt===void 0&&(Z===null?nt=i.TEXTURE0+U-1:nt=Z);let St=et[nt];St===void 0&&(St={type:void 0,texture:void 0},et[nt]=St),(St.type!==P||St.texture!==$)&&(Z!==nt&&(i.activeTexture(nt),Z=nt),i.bindTexture(P,$||It[P]),St.type=P,St.texture=$)}function N(){let P=et[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ee(){try{i.compressedTexImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function wt(){try{i.texSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Wt(){try{i.texStorage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function v(){try{i.texImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function X(){try{i.texImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function ht(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function rt(P,$){f[P]!==$&&(i.pixelStorei(P,$),f[P]=$)}function vt(P){V.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),V.copy(P))}function _t(P){at.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),at.copy(P))}function it(P,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let St=nt.get(P);St===void 0&&(St=i.getUniformBlockIndex($,P.name),i.uniformBlockBinding($,St,St),nt.set(P,St))}function st(P,$,nt){let xt=c.get($).get(P);l[xt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,nt),l[xt]=nt)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,et={},u={},l={},d=new WeakMap,g=[],_=null,m=!1,p=null,y=null,b=null,A=null,S=null,E=null,x=null,w=new Yt(0,0,0),O=0,I=!1,L=null,H=null,K=null,R=null,B=null,V.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Bt,bindFramebuffer:de,drawBuffers:Ot,useProgram:pe,setBlending:kt,setMaterial:lt,setFlipSided:Dt,setCullFace:Ft,setLineWidth:Ne,setPolygonOffset:xe,setScissorTest:ie,activeTexture:ve,bindTexture:Xe,unbindTexture:N,compressedTexImage2D:Ee,compressedTexImage3D:ye,texImage2D:v,texImage3D:X,pixelStorei:rt,getParameter:ht,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:Wt,texStorage3D:T,texSubImage2D:Ae,texSubImage3D:wt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Zt,scissor:vt,viewport:_t,reset:gt}}function X0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,_=new FinalizationRegistry(T=>g.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,v){return m?new OffscreenCanvas(T,v):ir("canvas")}function y(T,v,X){let ht=1,rt=Wt(T);if((rt.width>X||rt.height>X)&&(ht=X/Math.max(rt.width,rt.height)),ht<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let vt=Math.floor(ht*rt.width),_t=Math.floor(ht*rt.height);u===void 0&&(u=p(vt,_t));let it=v?p(vt,_t):u;return it.width=vt,it.height=_t,it.getContext("2d").drawImage(T,0,0,vt,_t),Kt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+vt+"x"+_t+")."),it}else return"data"in T&&Kt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),T;return T}function b(T){return T.generateMipmaps}function A(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,v,X,ht,rt,vt=!1){if(T!==null){if(i[T]!==void 0)return i[T];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let _t;ht&&(_t=t.get("EXT_texture_norm16"),_t||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=v;if(v===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8),X===i.UNSIGNED_SHORT&&_t&&(it=_t.R16_EXT),X===i.SHORT&&_t&&(it=_t.R16_SNORM_EXT)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),v===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8),X===i.UNSIGNED_SHORT&&_t&&(it=_t.RG16_EXT),X===i.SHORT&&_t&&(it=_t.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),v===i.RGB&&(X===i.UNSIGNED_SHORT&&_t&&(it=_t.RGB16_EXT),X===i.SHORT&&_t&&(it=_t.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),v===i.RGBA){let st=vt?nr:ge.getTransfer(rt);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=st===we?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&_t&&(it=_t.RGBA16_EXT),X===i.SHORT&&_t&&(it=_t.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(T,v){let X;return T?v===null||v===Fn||v===Xi?X=i.DEPTH24_STENCIL8:v===En?X=i.DEPTH32F_STENCIL8:v===Us&&(X=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Fn||v===Xi?X=i.DEPTH_COMPONENT24:v===En?X=i.DEPTH_COMPONENT32F:v===Us&&(X=i.DEPTH_COMPONENT16),X}function w(T,v){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==$e&&T.minFilter!==qe?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function O(T){let v=new WeakRef(T);n.get(T).__ref=v,g.add(v),_.register(T,v,v)}function I(T){let v=n.get(T).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function L(T){K(T.target)}function H(T){R(T.target)}function K(T){T.removeEventListener("dispose",L),I(T),U(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function R(T){T.removeEventListener("dispose",H),I(T),q(T)}function B(){for(let T of g){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):K(v))}g.clear(),f.clear()}function U(T){let v=n.get(T);if(v.__webglInit===void 0)return;let X=T.source,ht=d.get(X);if(ht){let rt=ht[v.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&z(T),Object.keys(ht).length===0&&d.delete(X)}n.remove(T)}function z(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let X=T.source,ht=d.get(X);delete ht[v.__cacheKey],a.memory.textures--}function q(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let X=T.depthTexture;if(X&&X.renderTarget===T&&K(X),T.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(v.__webglFramebuffer[rt]))for(let vt=0;vt<v.__webglFramebuffer[rt].length;vt++)i.deleteFramebuffer(v.__webglFramebuffer[rt][vt]);else i.deleteFramebuffer(v.__webglFramebuffer[rt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[rt])}else{if(Array.isArray(v.__webglFramebuffer))for(let rt=0;rt<v.__webglFramebuffer.length;rt++)i.deleteFramebuffer(v.__webglFramebuffer[rt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let rt=0;rt<v.__webglColorRenderbuffer.length;rt++)v.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[rt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ht=T.textures;for(let rt=0,vt=ht.length;rt<vt;rt++){let _t=n.get(ht[rt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(ht[rt])}n.remove(T)}let k=0;function Z(){k=0}function et(){return k}function tt(T){k=T}function ut(){let T=k;return T>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function V(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function at(T,v){let X=n.get(T);if(T.isVideoTexture&&Ce(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&X.__version!==T.version){let ht=T.image;if(ht===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(X,T,v);return}}else T.isExternalTexture&&(X.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function dt(T,v){let X=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){lt(X,T,v);return}else T.isExternalTexture&&(X.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function It(T,v){let X=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){lt(X,T,v);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function ct(T,v){let X=n.get(T);if(T.version>0&&X.__version!==T.version){Dt(X,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let Bt={[Ss]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},de={[$e]:i.NEAREST,[Nh]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[yn]:i.LINEAR_MIPMAP_LINEAR},Ot={[Bh]:i.NEVER,[Wl]:i.ALWAYS,[zh]:i.LESS,[Gl]:i.LEQUAL,[kh]:i.EQUAL,[Hl]:i.GEQUAL,[Vh]:i.GREATER,[Gh]:i.NOTEQUAL};function pe(T,v){if(v.type===En&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===qe||v.magFilter===Qa||v.magFilter===br||v.magFilter===yn||v.minFilter===qe||v.minFilter===Qa||v.minFilter===br||v.minFilter===yn)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Bt[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Bt[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Bt[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,de[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,de[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$e||v.minFilter!==br&&v.minFilter!==yn||v.type===En&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function mt(T,v){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",L),O(v));let ht=v.source,rt=d.get(ht);rt===void 0&&(rt={},d.set(ht,rt));let vt=V(v);if(vt!==T.__cacheKey){rt[vt]===void 0&&(rt[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[vt].usedTimes++;let _t=rt[T.__cacheKey];_t!==void 0&&(rt[T.__cacheKey].usedTimes--,_t.usedTimes===0&&z(v)),T.__cacheKey=vt,T.__webglTexture=rt[vt].texture}return X}function Lt(T,v,X){return Math.floor(Math.floor(T/X)/v)}function kt(T,v,X,ht){let vt=T.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,X,ht,v.data);else{vt.sort((P,$)=>P.start-$.start);let _t=0;for(let P=1;P<vt.length;P++){let $=vt[_t],nt=vt[P],St=$.start+$.count,xt=Lt(nt.start,v.width,4),yt=Lt($.start,v.width,4);nt.start<=St+1&&xt===yt&&Lt(nt.start+nt.count-1,v.width,4)===xt?$.count=Math.max($.count,nt.start+nt.count-$.start):(++_t,vt[_t]=nt)}vt.length=_t+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let P=0,$=vt.length;P<$;P++){let nt=vt[P],St=Math.floor(nt.start/4),xt=Math.ceil(nt.count/4),yt=St%v.width,Ht=Math.floor(St/v.width),se=xt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,yt,Ht,se,pt,X,ht,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function lt(T,v,X){let ht=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ht=i.TEXTURE_3D);let rt=mt(T,v),vt=v.source;e.bindTexture(ht,T.__webglTexture,i.TEXTURE0+X);let _t=n.get(vt);if(vt.version!==_t.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let pt=ge.getPrimaries(ge.workingColorSpace),Xt=v.colorSpace===ui?null:ge.getPrimaries(v.colorSpace),re=v.colorSpace===ui||pt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let st=y(v.image,!1,s.maxTextureSize);st=Zt(v,st);let gt=r.convert(v.format,v.colorSpace),P=r.convert(v.type),$=E(v.internalFormat,gt,P,v.normalized,v.colorSpace,v.isVideoTexture);pe(ht,v);let nt,St=v.mipmaps,xt=v.isVideoTexture!==!0,yt=_t.__version===void 0||rt===!0,Ht=vt.dataReady,se=w(v,st);if(v.isDepthTexture)$=x(v.format===hi,v.type),yt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,$,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,$,st.width,st.height,0,gt,P,null));else if(v.isDataTexture)if(St.length>0){xt&&yt&&e.texStorage2D(i.TEXTURE_2D,se,$,St[0].width,St[0].height);for(let pt=0,Xt=St.length;pt<Xt;pt++)nt=St[pt],xt?Ht&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,nt.width,nt.height,gt,P,nt.data):e.texImage2D(i.TEXTURE_2D,pt,$,nt.width,nt.height,0,gt,P,nt.data);v.generateMipmaps=!1}else xt?(yt&&e.texStorage2D(i.TEXTURE_2D,se,$,st.width,st.height),Ht&&kt(v,st,gt,P)):e.texImage2D(i.TEXTURE_2D,0,$,st.width,st.height,0,gt,P,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){xt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,$,St[0].width,St[0].height,st.depth);for(let pt=0,Xt=St.length;pt<Xt;pt++)if(nt=St[pt],v.format!==Bn)if(gt!==null)if(xt){if(Ht)if(v.layerUpdates.size>0){let re=$l(nt.width,nt.height,v.format,v.type);for(let Et of v.layerUpdates){let Me=nt.data.subarray(Et*re/nt.data.BYTES_PER_ELEMENT,(Et+1)*re/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Et,nt.width,nt.height,1,gt,Me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,st.depth,gt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,$,nt.width,nt.height,st.depth,0,nt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,st.depth,gt,P,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,$,nt.width,nt.height,st.depth,0,gt,P,nt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{xt&&yt&&e.texStorage2D(i.TEXTURE_2D,se,$,St[0].width,St[0].height);for(let pt=0,Xt=St.length;pt<Xt;pt++)nt=St[pt],v.format!==Bn?gt!==null?xt?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,nt.width,nt.height,gt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,$,nt.width,nt.height,0,nt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Ht&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,nt.width,nt.height,gt,P,nt.data):e.texImage2D(i.TEXTURE_2D,pt,$,nt.width,nt.height,0,gt,P,nt.data)}else if(v.isDataArrayTexture)if(xt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,$,st.width,st.height,st.depth),Ht)if(v.layerUpdates.size>0){let pt=$l(st.width,st.height,v.format,v.type);for(let Xt of v.layerUpdates){let re=st.data.subarray(Xt*pt/st.data.BYTES_PER_ELEMENT,(Xt+1)*pt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,st.width,st.height,1,gt,P,re)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,gt,P,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,st.width,st.height,st.depth,0,gt,P,st.data);else if(v.isData3DTexture)xt?(yt&&e.texStorage3D(i.TEXTURE_3D,se,$,st.width,st.height,st.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,gt,P,st.data)):e.texImage3D(i.TEXTURE_3D,0,$,st.width,st.height,st.depth,0,gt,P,st.data);else if(v.isFramebufferTexture){if(yt)if(xt)e.texStorage2D(i.TEXTURE_2D,se,$,st.width,st.height);else{let pt=st.width,Xt=st.height;for(let re=0;re<se;re++)e.texImage2D(i.TEXTURE_2D,re,$,pt,Xt,0,gt,P,null),pt>>=1,Xt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),st.parentNode!==pt){pt.appendChild(st),f.add(v),pt.onpaint=Xt=>{let re=Xt.changedElements;for(let Et of f)re.includes(Et.image)&&(Et.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{let re=i.RGBA,Et=i.RGBA,Me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,Et,Me,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(xt&&yt){let pt=Wt(St[0]);e.texStorage2D(i.TEXTURE_2D,se,$,pt.width,pt.height)}for(let pt=0,Xt=St.length;pt<Xt;pt++)nt=St[pt],xt?Ht&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,gt,P,nt):e.texImage2D(i.TEXTURE_2D,pt,$,gt,P,nt);v.generateMipmaps=!1}else if(xt){if(yt){let pt=Wt(st);e.texStorage2D(i.TEXTURE_2D,se,$,pt.width,pt.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,P,st)}else e.texImage2D(i.TEXTURE_2D,0,$,gt,P,st);b(v)&&v.mipmapsAutoUpdate===!0&&A(ht),_t.__version=vt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Dt(T,v,X){if(v.image.length!==6)return;let ht=mt(T,v),rt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+X);let vt=n.get(rt);if(rt.version!==vt.__version||ht===!0){e.activeTexture(i.TEXTURE0+X);let _t=ge.getPrimaries(ge.workingColorSpace),it=v.colorSpace===ui?null:ge.getPrimaries(v.colorSpace),st=v.colorSpace===ui||_t===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let gt=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,$=[];for(let Et=0;Et<6;Et++)!gt&&!P?$[Et]=y(v.image[Et],!0,s.maxCubemapSize):$[Et]=P?v.image[Et].image:v.image[Et],$[Et]=Zt(v,$[Et]);let nt=$[0],St=r.convert(v.format,v.colorSpace),xt=r.convert(v.type),yt=E(v.internalFormat,St,xt,v.normalized,v.colorSpace),Ht=v.isVideoTexture!==!0,se=vt.__version===void 0||ht===!0,pt=rt.dataReady,Xt=w(v,nt);pe(i.TEXTURE_CUBE_MAP,v);let re;if(v.isDepthTexture){if(yt=x(v.format===hi,v.type),se)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,nt.width,nt.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,yt,nt.width,nt.height,0,St,xt,null)}else if(gt){Ht&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,yt,nt.width,nt.height);for(let Et=0;Et<6;Et++){re=$[Et].mipmaps;for(let Me=0;Me<re.length;Me++){let Ge=re[Me];v.format!==Bn?St!==null?Ht?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Me,0,0,Ge.width,Ge.height,St,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Me,yt,Ge.width,Ge.height,0,Ge.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Me,0,0,Ge.width,Ge.height,St,xt,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Me,yt,Ge.width,Ge.height,0,St,xt,Ge.data)}}}else{if(re=v.mipmaps,Ht&&se){re.length>0&&Xt++;let Et=Wt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,yt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(P){Ht?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,$[Et].width,$[Et].height,St,xt,$[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,yt,$[Et].width,$[Et].height,0,St,xt,$[Et].data);for(let Me=0;Me<re.length;Me++){let Vn=re[Me].image[Et].image;Ht?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Me+1,0,0,Vn.width,Vn.height,St,xt,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Me+1,yt,Vn.width,Vn.height,0,St,xt,Vn.data)}}else{Ht?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,St,xt,$[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,yt,St,xt,$[Et]);for(let Me=0;Me<re.length;Me++){let Ge=re[Me];Ht?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Me+1,0,0,St,xt,Ge.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Me+1,yt,St,xt,Ge.image[Et])}}}b(v)&&v.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),vt.__version=rt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Ft(T,v,X,ht,rt,vt){let _t=r.convert(X.format,X.colorSpace),it=r.convert(X.type),st=E(X.internalFormat,_t,it,X.normalized,X.colorSpace),gt=n.get(v),P=n.get(X);if(P.__renderTarget=v,!gt.__hasExternalTextures){let $=Math.max(1,v.width>>vt),nt=Math.max(1,v.height>>vt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,vt,st,$,nt,v.depth,0,_t,it,null):e.texImage2D(rt,vt,st,$,nt,0,_t,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),wt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,rt,P.__webglTexture,0,Ae(v)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,rt,P.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(T,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let ht=v.depthTexture,rt=ht&&ht.isDepthTexture?ht.type:null,vt=x(v.stencilBuffer,rt),_t=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(v),vt,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(v),vt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,vt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,T)}else{let ht=v.textures;for(let rt=0;rt<ht.length;rt++){let vt=ht[rt],_t=r.convert(vt.format,vt.colorSpace),it=r.convert(vt.type),st=E(vt.internalFormat,_t,it,vt.normalized,vt.colorSpace);wt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(v),st,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(v),st,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,st,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(T,v,X){let ht=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(v.depthTexture);rt.__renderTarget=v;let vt=ht?v.depthTexture.image[0]:v.depthTexture.image;(!rt.__webglTexture||vt.width!==v.width||vt.height!==v.height)&&(vt.width=v.width,vt.height=v.height,v.depthTexture.needsUpdate=!0),ht?ct(v.depthTexture,0):at(v.depthTexture,0);let _t=rt.__webglTexture,it=Ae(v),st=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,gt=v.depthTexture.format===hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ai)wt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,st,_t,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,st,_t,0);else if(v.depthTexture.format===hi)wt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,st,_t,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,st,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(T){let v=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ht=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ht){let rt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ht.removeEventListener("dispose",rt)};ht.addEventListener("dispose",rt),v.__depthDisposeCallback=rt}v.__boundDepthTexture=ht}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let ht=0;ht<6;ht++)xe(v.__webglFramebuffer[ht],T,ht);else T.texture.mipmaps.length>0?xe(v.__webglFramebuffer[0],T,0):xe(v.__webglFramebuffer,T,0);else if(X){v.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ht]),v.__webglDepthbuffer[ht]===void 0)v.__webglDepthbuffer[ht]=i.createRenderbuffer(),Ne(v.__webglDepthbuffer[ht],T,!1);else{let rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=v.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,vt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ne(v.__webglDepthbuffer,T,!1);else{let rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(T,v,X){let ht=n.get(T);v!==void 0&&Ft(ht.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ie(T)}function Xe(T){let v=T.texture,X=n.get(T),ht=n.get(v);T.addEventListener("dispose",H),O(T);let rt=T.textures,vt=T.isWebGLCubeRenderTarget===!0,_t=rt.length>1;if(_t||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=v.version,a.memory.textures++),vt){X.__webglFramebuffer=[];for(let it=0;it<6;it++)if(v.mipmaps.length>0){X.__webglFramebuffer[it]=[];for(let st=0;st<v.mipmaps.length;st++)X.__webglFramebuffer[it][st]=i.createFramebuffer()}else X.__webglFramebuffer[it]=i.createFramebuffer()}else{if(v.mipmaps.length>0){X.__webglFramebuffer=[];for(let it=0;it<v.mipmaps.length;it++)X.__webglFramebuffer[it]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(_t)for(let it=0,st=rt.length;it<st;it++){let gt=n.get(rt[it]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&wt(T)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let st=rt[it];X.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let gt=r.convert(st.format,st.colorSpace),P=r.convert(st.type),$=E(st.internalFormat,gt,P,st.normalized,st.colorSpace,T.isXRRenderTarget===!0),nt=Ae(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,X.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(X.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),pe(i.TEXTURE_CUBE_MAP,v);for(let it=0;it<6;it++)if(v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)Ft(X.__webglFramebuffer[it][st],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else Ft(X.__webglFramebuffer[it],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);b(v)?A(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let it=0,st=rt.length;it<st;it++){let gt=rt[it],P=n.get(gt),$=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,P.__webglTexture),pe($,gt),Ft(X.__webglFramebuffer,T,gt,i.COLOR_ATTACHMENT0+it,$,0),b(gt)&&A($)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(it=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ht.__webglTexture),pe(it,v),v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)Ft(X.__webglFramebuffer[st],T,v,i.COLOR_ATTACHMENT0,it,st);else Ft(X.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,it,0);b(v)?A(it):v.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&ie(T)}function N(T){let v=T.textures;for(let X=0,ht=v.length;X<ht;X++){let rt=v[X];if(b(rt)&&rt.mipmapsAutoUpdate===!0){let vt=S(T),_t=n.get(rt).__webglTexture;e.bindTexture(vt,_t),A(vt),e.unbindTexture()}}}let Ee=[];function ye(T){if(T.samples>0){if(wt(T)===!1){let v=T.textures,X=T.width,ht=T.height,rt=i.COLOR_BUFFER_BIT,vt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(T),it=v.length>1;if(it)for(let gt=0;gt<v.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<v.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let P=n.get(v[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,X,ht,0,0,X,ht,rt,i.NEAREST),l===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ee.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let gt=0;gt<v.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let P=n.get(v[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ae(T){return Math.min(s.maxSamples,T.samples)}function wt(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ce(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Zt(T,v){let X=T.colorSpace,ht=T.format,rt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==er&&X!==ui&&(ge.getTransfer(X)===we?(ht!==Bn||rt!==fn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",X)),v}function Wt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=Z,this.getTextureUnits=et,this.setTextureUnits=tt,this.setTexture2D=at,this.setTexture2DArray=dt,this.setTexture3D=It,this.setTextureCube=ct,this.rebindTextures=ve,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=wt,this.dispose=B}function Y0(i,t){function e(n,s=ui){let r,a=ge.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Vl)return i.RGB;if(n===Bn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===Ri)return i.RED;if(n===no)return i.RED_INTEGER;if(n===Jn)return i.RG;if(n===io)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===Ar||n===wr||n===Tr||n===Er)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===Cr||n===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===ho)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fo)return r.COMPRESSED_R11_EAC;if(n===po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Cr)return r.COMPRESSED_RG11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===go||n===xo||n===vo||n===_o||n===yo||n===Mo||n===So||n===bo||n===Ao||n===wo||n===To||n===Eo||n===Co||n===Ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Io||n===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Do||n===No||n===Rr||n===Uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:q0,fragmentShader:Z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends Nn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new dc,p={},y=e.getContextAttributes(),b=null,A=null,S=[],E=[],x=new jt,w=null,O=null,I=new cn;I.viewport=new Oe;let L=new cn;L.viewport=new Oe;let H=[I,L],K=new Za,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let at=S[V];return at===void 0&&(at=new Cs,S[V]=at),at.getTargetRaySpace()},this.getControllerGrip=function(V){let at=S[V];return at===void 0&&(at=new Cs,S[V]=at),at.getGripSpace()},this.getHand=function(V){let at=S[V];return at===void 0&&(at=new Cs,S[V]=at),at.getHandSpace()};function U(V){let at=E.indexOf(V.inputSource);if(at===-1)return;let dt=S[at];dt!==void 0&&(dt.update(V.inputSource,V.frame,c||a),dt.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let V=0;V<S.length;V++){let at=E[V];at!==null&&(E[V]=null,S[V].disconnect(at))}R=null,B=null,m.reset();for(let V in p)delete p[V];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,A=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),O!==null){let V=O.camera;V.fov=O.fov,V.zoom=O.zoom,V.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,It=null,ct=null;y.depth&&(ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?hi:ai,It=y.stencil?Xi:Fn);let Bt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new xn(u.textureWidth,u.textureHeight,{format:Bn,type:fn,depthTexture:new ci(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new xn(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(V){for(let at=0;at<V.removed.length;at++){let dt=V.removed[at],It=E.indexOf(dt);It>=0&&(E[It]=null,S[It].disconnect(dt))}for(let at=0;at<V.added.length;at++){let dt=V.added[at],It=E.indexOf(dt);if(It===-1){for(let Bt=0;Bt<S.length;Bt++)if(Bt>=E.length){E.push(dt),It=Bt;break}else if(E[Bt]===null){E[Bt]=dt,It=Bt;break}if(It===-1)break}let ct=S[It];ct&&ct.connect(dt)}}function k(V,at){at===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(at.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let at=V.near,dt=V.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),K.near=L.near=I.near=at,K.far=L.far=I.far=dt,(R!==K.near||B!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),R=K.near,B=K.far),K.layers.mask=V.layers.mask|6,I.layers.mask=K.layers.mask&-5,L.layers.mask=K.layers.mask&-3;let It=V.parent,ct=K.cameras;k(K,It);for(let Bt=0;Bt<ct.length;Bt++)k(ct[Bt],It);K.projectionMatrix.copy(I.projectionMatrix),K.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&V.isPerspectiveCamera&&(O={camera:V,fov:V.fov,zoom:V.zoom}),Z(V,K,It)};function Z(V,at,dt){dt===null?V.matrix.copy(at.matrixWorld):(V.matrix.copy(dt.matrixWorld),V.matrix.invert(),V.matrix.multiply(at.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(at.projectionMatrix),V.projectionMatrixInverse.copy(at.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ws*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(V){return p[V]};let et=null;function tt(V,at){if(h=at.getViewerPose(c||a),g=at,h!==null){let dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let It=!1;dt.length!==K.cameras.length&&(K.cameras.length=0,It=!0);for(let Ot=0;Ot<dt.length;Ot++){let pe=dt[Ot],mt=null;if(d!==null)mt=d.getViewport(pe);else{let kt=f.getViewSubImage(u,pe);mt=kt.viewport,Ot===0&&(t.setRenderTargetTextures(A,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(A))}let Lt=H[Ot];Lt===void 0&&(Lt=new cn,Lt.layers.enable(Ot),Lt.viewport=new Oe,H[Ot]=Lt),Lt.matrix.fromArray(pe.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(pe.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(mt.x,mt.y,mt.width,mt.height),Ot===0&&(K.matrix.copy(Lt.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),It===!0&&K.cameras.push(Lt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ot=f.getDepthInformation(dt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(ct&&ct.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<dt.length;Ot++){let pe=dt[Ot].camera;if(pe){let mt=p[pe];mt||(mt=new dr,p[pe]=mt);let Lt=f.getCameraImage(pe);mt.sourceTexture=Lt}}}}for(let dt=0;dt<S.length;dt++){let It=E[dt],ct=S[dt];It!==null&&ct!==void 0&&ct.update(It,at,c||a)}et&&et(V,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let ut=new Mu;ut.setAnimationLoop(tt),this.setAnimationLoop=function(V){et=V},this.dispose=function(){}}},J0=new _e,Iu=new ee;Iu.set(-1,0,0,0,1,0,0,0,1);function K0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,b,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,A)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),b=y.envMap,A=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(A)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Iu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j0(i,t,e,n){let s={},r={};function a(y,b){let A=b.program;n.uniformBlockBinding(y,A,s[y.id])}function o(y,b){let A=s[y.id];A===void 0&&(g(y),A=l(y),s[y.id]=A,y.addEventListener("dispose",m));let S=b.program;n.updateUBOMapping(y,S);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let b=i.createBuffer(),A=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],A=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,x=A.length;E<x;E++){let w=A[E];if(Array.isArray(w))for(let O=0,I=w.length;O<I;O++)h(w[O],E,O,S);else h(w,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,A,S){if(u(y,b,A,S)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let O=0;O<x.length;O++){let I=x[O],L=_(I,!0);f(I,y.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function f(y,b,A){typeof y=="number"||typeof y=="boolean"?b[A]=y:y.isMatrix3?(b[A]=y.elements[0],b[A+1]=y.elements[1],b[A+2]=y.elements[2],b[A+3]=0,b[A+4]=y.elements[3],b[A+5]=y.elements[4],b[A+6]=y.elements[5],b[A+7]=0,b[A+8]=y.elements[6],b[A+9]=y.elements[7],b[A+10]=y.elements[8],b[A+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-A),A):y.toArray(b,A)}function u(y,b,A,S){let E=y.value,x=b+"_"+A;if(Array.isArray(E)){S[x]===void 0&&(S[x]=[]);let w=S[x],O=!1;for(let I=0;I<E.length;I++)d(E[I],w,I)===!0&&(O=!0);return O}return d(E,S,x)}function d(y,b,A){if(b[A]===void 0)return typeof y=="number"||typeof y=="boolean"?b[A]=y:ArrayBuffer.isView(y)?b[A]=y.slice():b[A]=y.clone(),!0;{let S=b[A];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function g(y){let b=y.uniforms,A=0,S=16;for(let x=0,w=b.length;x<w;x++){let O=Array.isArray(b[x])?b[x]:[b[x]];for(let I=0,L=O.length;I<L;I++){let H=O[I],K=Array.isArray(H.value)?H.value:[H.value],R=Array.isArray(b[x])||Array.isArray(H.value),B=A;for(let z=0,q=K.length;z<q;z++){let k=K[z],Z=_(k,R),et=A%S,tt=et%Z.boundary,ut=et+tt;A+=tt,ut!==0&&S-ut<Z.storage&&(A+=S-ut),z===0&&(B=A),A+=Z.storage}let U=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new U((A-B)/Float32Array.BYTES_PER_ELEMENT),H.__offset=B}}let E=A%S;return E>0&&(A+=S-E),y.__size=A,y.__cache={},this}function _(y,b){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=16,A.storage=48):y.isMatrix4?(A.boundary=16,A.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(y){let b=y.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var Q0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function $0(){return Kn===null&&(Kn=new li(Q0,16,16,Jn,On),Kn.name="DFG_LUT",Kn.minFilter=qe,Kn.magFilter=qe,Kn.wrapS=Hn,Kn.wrapT=Hn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var zo=class{constructor(t={}){let{canvas:e=Wh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=d,m=new Set([so,io,no]),p=new Set([fn,Fn,Us,Xi,to,eo]),y=new Uint32Array(4),b=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},S=null,E=null,x=[],w=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,H=null,K=null,R=null,B=null;this._outputColorSpace=gn;let U=0,z=0,q=null,k=-1,Z=null,et=new Oe,tt=new Oe,ut=null,V=new Yt(0),at=0,dt=e.width,It=e.height,ct=1,Bt=null,de=null,Ot=new Oe(0,0,dt,It),pe=new Oe(0,0,dt,It),mt=!1,Lt=new Si,kt=new La,lt=!1,Dt=!1,Ft=new _e,Ne=new G,xe=new Oe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Xe(){return q===null?ct:1}let N=n;function Ee(M,D){return e.getContext(M,D)}let ye,Ae,wt,Ce,Zt,Wt,T,v,X,ht,rt,vt,_t,it,st,gt,P,$,nt,St,xt,yt,Ht;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Et,!1),N===null){let D="webgl2";if(N=Ee(D,M),N===null)throw Ee(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(M){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),$t("WebGLRenderer: "+M.message),M}function se(){ye=new hg(N),ye.init(),xt=new Y0(N,ye),Ae=new $m(N,ye,t,xt),wt=new W0(N,ye),Ae.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),K=N.createFramebuffer(),R=N.createFramebuffer(),B=N.createFramebuffer(),Ce=new dg(N),Zt=new P0,Wt=new X0(N,ye,wt,Zt,Ae,xt,Ce),T=new cg(I),v=new md(N),yt=new jm(N,v),X=new ug(N,v,Ce,yt),ht=new mg(N,X,v,yt,Ce),$=new pg(N,Ae,Wt),st=new tg(Zt),rt=new R0(I,T,ye,Ae,yt,st),vt=new K0(I,Zt),_t=new L0,it=new B0(ye),P=new Km(I,T,wt,ht,g,l),gt=new H0(I,ht,Ae),Ht=new j0(N,Ce,Ae,wt),nt=new Qm(N,ye,Ce),St=new fg(N,ye,Ce),Ce.programs=rt.programs,I.capabilities=Ae,I.extensions=ye,I.properties=Zt,I.renderLists=_t,I.shadowMap=gt,I.state=wt,I.info=Ce}_!==fn&&(O=new xg(_,e.width,e.height,o,s,r));let pt=new pc(I,N);this.xr=pt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(M){M!==void 0&&(ct=M,this.setSize(dt,It,!1))},this.getSize=function(M){return M.set(dt,It)},this.setSize=function(M,D,j=!0){if(pt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=M,It=D,e.width=Math.floor(M*ct),e.height=Math.floor(D*ct),j===!0&&(e.style.width=M+"px",e.style.height=D+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(dt*ct,It*ct).floor()},this.setDrawingBufferSize=function(M,D,j){dt=M,It=D,ct=j,e.width=Math.floor(M*j),e.height=Math.floor(D*j),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(_===fn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(et)},this.getViewport=function(M){return M.copy(Ot)},this.setViewport=function(M,D,j,W){M.isVector4?Ot.set(M.x,M.y,M.z,M.w):Ot.set(M,D,j,W),wt.viewport(et.copy(Ot).multiplyScalar(Xe()).round())},this.getScissor=function(M){return M.copy(pe)},this.setScissor=function(M,D,j,W){M.isVector4?pe.set(M.x,M.y,M.z,M.w):pe.set(M,D,j,W),wt.scissor(tt.copy(pe).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(M){wt.setScissorTest(mt=M)},this.setOpaqueSort=function(M){Bt=M},this.setTransparentSort=function(M){de=M},this.getClearColor=function(M){return M.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,j=!0){let W=0;if(M){let Y=!1;if(q!==null){let Mt=q.texture.format;Y=m.has(Mt)}if(Y){let Mt=q.texture.type,Ut=p.has(Mt),bt=P.getClearColor(),Tt=P.getClearAlpha(),Nt=bt.r,qt=bt.g,le=bt.b;Ut?(y[0]=Nt,y[1]=qt,y[2]=le,y[3]=Tt,N.clearBufferuiv(N.COLOR,0,y)):(b[0]=Nt,b[1]=qt,b[2]=le,b[3]=Tt,N.clearBufferiv(N.COLOR,0,b))}else W|=N.COLOR_BUFFER_BIT}D&&(W|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),H=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),P.dispose(),_t.dispose(),it.dispose(),Wt.dispose(),Zt.dispose(),T.dispose(),ht.dispose(),X.dispose(),yt.dispose(),Ht.dispose(),rt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",zr),pt.removeEventListener("sessionend",ts),Sn.stop()};function Xt(M){M.preventDefault(),Yl("WebGLRenderer: Context Lost."),L=!0}function re(){Yl("WebGLRenderer: Context Restored."),L=!1;let M=Ce.autoReset,D=gt.enabled,j=gt.autoUpdate,W=gt.needsUpdate,Y=gt.type;se(),Ce.autoReset=M,gt.enabled=D,gt.autoUpdate=j,gt.needsUpdate=W,gt.type=Y}function Et(M){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Me(M){let D=M.target;D.removeEventListener("dispose",Me),Ge(D)}function Ge(M){Vn(M),Zt.remove(M)}function Vn(M){let D=Zt.get(M).programs;D!==void 0&&(D.forEach(function(j){rt.releaseProgram(j)}),M.isShaderMaterial&&rt.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,j,W,Y,Mt){D===null&&(D=ie);let Ut=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,bt=kr(M,D,j,W,Y);wt.setMaterial(W,Ut);let Tt=j.index,Nt=1;if(W.wireframe===!0){if(Tt=X.getWireframeAttribute(j),Tt===void 0)return;Nt=2}let qt=j.drawRange,le=j.attributes.position,Ct=qt.start*Nt,he=(qt.start+qt.count)*Nt;Mt!==null&&(Ct=Math.max(Ct,Mt.start*Nt),he=Math.min(he,(Mt.start+Mt.count)*Nt)),Tt!==null?(Ct=Math.max(Ct,0),he=Math.min(he,Tt.count)):le!=null&&(Ct=Math.max(Ct,0),he=Math.min(he,le.count));let C=he-Ct;if(C<0||C===1/0)return;yt.setup(Y,W,bt,j,Tt);let Q,J=nt;if(Tt!==null&&(Q=v.get(Tt),J=St,J.setIndex(Q)),Y.isMesh)W.wireframe===!0?(wt.setLineWidth(W.wireframeLinewidth*Xe()),J.setMode(N.LINES)):J.setMode(N.TRIANGLES);else if(Y.isLine){let ft=W.linewidth;ft===void 0&&(ft=1),wt.setLineWidth(ft*Xe()),Y.isLineSegments?J.setMode(N.LINES):Y.isLineLoop?J.setMode(N.LINE_LOOP):J.setMode(N.LINE_STRIP)}else Y.isPoints?J.setMode(N.POINTS):Y.isSprite&&J.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))J.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ft=Y._multiDrawStarts,F=Y._multiDrawCounts,ot=Y._multiDrawCount,Pt=Tt?v.get(Tt).bytesPerElement:1,ue=Zt.get(W).currentProgram.getUniforms();for(let ae=0;ae<ot;ae++)ue.setValue(N,"_gl_DrawID",ae),J.render(ft[ae]/Pt,F[ae])}else if(Y.isInstancedMesh)J.renderInstances(Ct,C,Y.count);else if(j.isInstancedBufferGeometry){let ft=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,F=Math.min(j.instanceCount,ft);J.renderInstances(Ct,C,F)}else J.render(Ct,C)};function Qi(M,D,j,W){H!==null&&M.isNodeMaterial&&H.setObject(W,M),lt===!0&&st.setState(M,j,!1),M.transparent===!0&&M.side===ke&&M.forceSinglePass===!1?(M.side=We,M.needsUpdate=!0,bn(M,D,W),M.side=Ci,M.needsUpdate=!0,bn(M,D,W),M.side=ke):bn(M,D,W)}this.compile=function(M,D,j=null){j===null&&(j=M),H!==null&&H.renderStart(M,D,j),E=it.get(j),E.init(D),w.push(E),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(D.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),M!==j&&M.traverseVisible(function(Y){Y.isLight&&Y.layers.test(D.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),Dt=this.localClippingEnabled,lt=st.init(this.clippingPlanes,Dt),lt===!0&&st.setGlobalState(this.clippingPlanes,D),H!==null&&gt.render(E.state.shadowsArray,j,D);let W=new Set;return M.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Ut=0;Ut<Mt.length;Ut++){let bt=Mt[Ut];Qi(bt,j,D,Y),W.add(bt)}else Qi(Mt,j,D,Y),W.add(Mt)}),E=w.pop(),H!==null&&H.renderEnd(),W},this.compileAsync=function(M,D,j=null){let W=this.compile(M,D,j);return new Promise(Y=>{function Mt(){if(W.forEach(function(Ut){let Tt=Zt.get(Ut).currentProgram;(Tt===void 0||Tt.isReady())&&W.delete(Ut)}),W.size===0){Y(M);return}setTimeout(Mt,10)}ye.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let $i=null;function Br(M){$i&&$i(M)}function zr(){Sn.stop()}function ts(){Sn.start()}let Sn=new Mu;Sn.setAnimationLoop(Br),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(M){$i=M,pt.setAnimationLoop(M),M===null?Sn.stop():Sn.start()},pt.addEventListener("sessionstart",zr),pt.addEventListener("sessionend",ts),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(M,D);let j=pt.enabled===!0&&pt.isPresenting===!0,W=O!==null&&(q===null||j)&&O.begin(I,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(D),D=pt.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,D,q),E=it.get(M,w.length),E.init(D),E.state.textureUnits=Wt.getTextureUnits(),w.push(E),Ft.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?kt.setFromArrayCamera(D):Lt.setFromProjectionMatrix(Ft,Tn,D.reversedDepth),Dt=this.localClippingEnabled,lt=st.init(this.clippingPlanes,Dt),S=_t.get(M,x.length),S.init(),x.push(S),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Ut=I.xr.getDepthSensingMesh();Ut!==null&&di(Ut,D,-1/0,I.sortObjects)}di(M,D,0,I.sortObjects),S.finish(),H!==null&&H.updateLights(E.state.lightsArray),I.sortObjects===!0&&S.sort(Bt,de),ve=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ve&&P.addToRenderList(S,M),this.info.autoReset===!0&&this.info.reset(),lt===!0&&st.beginShadows();let Y=E.state.shadowsArray;if(gt.render(Y,M,D),lt===!0&&st.endShadows(),(W&&O.hasRenderPass())===!1){let Ut=S.opaque,bt=S.transmissive;if(E.setupLights(),D.isArrayCamera){let Tt=D.cameras;if(bt.length>0)for(let Nt=0,qt=Tt.length;Nt<qt;Nt++){let le=Tt[Nt];Ws(Ut,bt,M,le)}ve&&P.render(M);for(let Nt=0,qt=Tt.length;Nt<qt;Nt++){let le=Tt[Nt];Pi(S,M,le,le.viewport)}}else bt.length>0&&Ws(Ut,bt,M,D),ve&&P.render(M),Pi(S,M,D)}q!==null&&z===0&&(Wt.updateMultisampleRenderTarget(q),Wt.updateRenderTargetMipmap(q)),W&&O.end(I),M.isScene===!0&&M.onAfterRender(I,M,D),yt.resetDefaultState(),k=-1,Z=null,w.pop(),w.length>0?(E=w[w.length-1],Wt.setTextureUnits(E.state.textureUnits),lt===!0&&st.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,H!==null&&H.renderEnd()};function di(M,D,j,W){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)j=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Ut=D.isArrayCamera?kt:Lt;if(!M.frustumCulled||M.intersectsFrustum(Ut)){W&&xe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ft);let bt=ht.update(M),Tt=M.material;Tt.visible&&S.push(M,bt,Tt,j,xe.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Ut=D.isArrayCamera?kt:Lt;if(!M.frustumCulled||M.intersectsFrustum(Ut)){let bt=ht.update(M),Tt=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),xe.copy(M.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),xe.copy(bt.boundingSphere.center)),xe.applyMatrix4(M.matrixWorld).applyMatrix4(Ft)),Array.isArray(Tt)){let Nt=bt.groups;for(let qt=0,le=Nt.length;qt<le;qt++){let Ct=Nt[qt],he=Tt[Ct.materialIndex];he&&he.visible&&S.push(M,bt,he,j,xe.z,Ct,D)}}else Tt.visible&&S.push(M,bt,Tt,j,xe.z,null,D)}}}let Mt=M.children;for(let Ut=0,bt=Mt.length;Ut<bt;Ut++)di(Mt[Ut],D,j,W)}function Pi(M,D,j,W){let{opaque:Y,transmissive:Mt,transparent:Ut}=M;E.setupLightsView(j),lt===!0&&st.setGlobalState(I.clippingPlanes,j),W&&wt.viewport(et.copy(W)),Y.length>0&&es(Y,D,j),Mt.length>0&&es(Mt,D,j),Ut.length>0&&es(Ut,D,j),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Ws(M,D,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Ct=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new xn(1,1,{generateMipmaps:!0,type:Ct?On:fn,minFilter:yn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Mt=E.state.transmissionRenderTarget[W.id],Ut=W.viewport||et;Mt.setSize(Ut.z*I.transmissionResolutionScale,Ut.w*I.transmissionResolutionScale);let bt=I.getRenderTarget(),Tt=I.getActiveCubeFace(),Nt=I.getActiveMipmapLevel();I.setRenderTarget(Mt),I.getClearColor(V),at=I.getClearAlpha(),at<1&&I.setClearColor(16777215,.5),I.clear(),ve&&P.render(j);let qt=I.toneMapping;I.toneMapping=Zn;let le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),lt===!0&&st.setGlobalState(I.clippingPlanes,W),es(M,j,W),Wt.updateMultisampleRenderTarget(Mt),Wt.updateRenderTargetMipmap(Mt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let he=0,C=D.length;he<C;he++){let Q=D[he],{object:J,geometry:ft,material:F,group:ot}=Q;if(F.side===ke&&J.layers.test(W.layers)){let Pt=F.side;F.side=We,F.needsUpdate=!0,pi(J,j,W,ft,F,ot),F.side=Pt,F.needsUpdate=!0,Ct=!0}}Ct===!0&&(Wt.updateMultisampleRenderTarget(Mt),Wt.updateRenderTargetMipmap(Mt))}I.setRenderTarget(bt,Tt,Nt),I.setClearColor(V,at),le!==void 0&&(W.viewport=le),I.toneMapping=qt}function es(M,D,j){let W=D.isScene===!0?D.overrideMaterial:null;for(let Y=0,Mt=M.length;Y<Mt;Y++){let Ut=M[Y],{object:bt,geometry:Tt,group:Nt}=Ut,qt=Ut.material;qt.allowOverride===!0&&W!==null&&(qt=W),bt.layers.test(j.layers)&&pi(bt,D,j,Tt,qt,Nt)}}function pi(M,D,j,W,Y,Mt){H!==null&&Y.isNodeMaterial&&H.setObject(M,Y),M.onBeforeRender(I,D,j,W,Y,Mt),M.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Y.onBeforeRender(I,D,j,W,M,Mt),Y.transparent===!0&&Y.side===ke&&Y.forceSinglePass===!1?(Y.side=We,Y.needsUpdate=!0,I.renderBufferDirect(j,D,W,Y,M,Mt),Y.side=Ci,Y.needsUpdate=!0,I.renderBufferDirect(j,D,W,Y,M,Mt),Y.side=ke):I.renderBufferDirect(j,D,W,Y,M,Mt),M.onAfterRender(I,D,j,W,Y,Mt)}function ns(M){let D=0;for(let j of M)j.texture!==null&&D++;return D}function bn(M,D,j){D.isScene!==!0&&(D=ie);let W=Zt.get(M),Y=E.state.lights,Mt=E.state.shadowsArray,Ut=Y.state.version,bt=rt.getParameters(M,Y.state,Mt,D,j,E.state.lightProbeGridArray),Tt=rt.getProgramCacheKey(bt),Nt=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,W.fog=D.fog;let qt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=T.get(M.envMap||W.environment,qt),W.envMapRotation=W.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Nt===void 0&&(M.addEventListener("dispose",Me),Nt=new Map,W.programs=Nt,W.programVariants=new Map);let le=Nt.get(Tt);if(le!==void 0){if(W.currentProgram===le&&W.lightsStateVersion===Ut)return ss(M,bt),le}else bt.uniforms=rt.getUniforms(M),H!==null&&M.isNodeMaterial&&H.build(M,j,bt),M.onBeforeCompile(bt,I),le=rt.acquireProgram(bt,Tt),Nt.set(Tt,le),W.uniforms=bt.uniforms;let Ct=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ct.clippingPlanes=st.uniform),ss(M,bt),W.needsLights=Vr(M),W.lightsStateVersion=Ut,W.needsLights&&(Ct.ambientLightColor.value=Y.state.ambient,Ct.lightProbe.value=Y.state.probe,Ct.sunLights.value=Y.state.sun,Ct.sunLightShadows.value=Y.state.sunShadow,Ct.directionalLights.value=Y.state.directional,Ct.directionalLightShadows.value=Y.state.directionalShadow,Ct.spotLights.value=Y.state.spot,Ct.spotLightShadows.value=Y.state.spotShadow,Ct.rectAreaLights.value=Y.state.rectArea,Ct.ltc_1.value=Y.state.rectAreaLTC1,Ct.ltc_2.value=Y.state.rectAreaLTC2,Ct.pointLights.value=Y.state.point,Ct.pointLightShadows.value=Y.state.pointShadow,Ct.hemisphereLights.value=Y.state.hemi,Ct.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ct.sunShadowCascade.value=Y.state.sunShadowCascade,Ct.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ct.spotLightMatrix.value=Y.state.spotLightMatrix,Ct.spotLightMap.value=Y.state.spotLightMap,Ct.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=ns(E.state.lightProbeGridArray),W.currentProgram=le,W.uniformsList=null,le}function Re(M,D,j,W,Y){let Mt=Zt.get(M),Ut=Mt.currentProgram.id+","+W+","+Y,bt=Mt.programVariants.get(Ut);return bt===void 0?(bt=bn(M,D,j),Mt.programVariants.set(Ut,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=W,Mt.toneMapping=Y),bt}function is(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Os.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function ss(M,D){let j=Zt.get(M);j.outputColorSpace=D.outputColorSpace,j.batching=D.batching,j.batchingColor=D.batchingColor,j.instancing=D.instancing,j.instancingColor=D.instancingColor,j.instancingMorph=D.instancingMorph,j.skinning=D.skinning,j.morphTargets=D.morphTargets,j.morphNormals=D.morphNormals,j.morphColors=D.morphColors,j.morphTargetsCount=D.morphTargetsCount,j.numClippingPlanes=D.numClippingPlanes,j.numIntersection=D.numClipIntersection,j.vertexAlphas=D.vertexAlphas,j.vertexTangents=D.vertexTangents,j.toneMapping=D.toneMapping}function kr(M,D,j,W,Y){D.isScene!==!0&&(D=ie),Wt.resetTextureUnits();let Mt=D.fog,Ut=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?D.environment:null,bt=q===null?I.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ge.workingColorSpace,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Nt=T.get(W.envMap||Ut,Tt),qt=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,le=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ct=!!j.morphAttributes.position,he=!!j.morphAttributes.normal,C=!!j.morphAttributes.color,Q=Zn;W.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Q=I.toneMapping);let J=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ft=J!==void 0?J.length:0,F=Zt.get(W),ot=E.state.lights;if(lt===!0&&(Dt===!0||M!==Z)){let At=M===Z&&W.id===k;st.setState(W,M,At)}let Pt=!1,ue=!1;W.version===F.__version?F.needsLights&&F.lightsStateVersion!==ot.state.version||Y.isBatchedMesh&&F.batching===!1||!Y.isBatchedMesh&&F.batching===!0||Y.isBatchedMesh&&F.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&F.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&F.instancing===!1||!Y.isInstancedMesh&&F.instancing===!0||Y.isSkinnedMesh&&F.skinning===!1||!Y.isSkinnedMesh&&F.skinning===!0||Y.isInstancedMesh&&F.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&F.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&F.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&F.instancingMorph===!1&&Y.morphTexture!==null||F.envMap!==Nt||W.fog===!0&&F.fog!==Mt||F.numClippingPlanes!==void 0&&(F.numClippingPlanes!==st.numPlanes||F.numIntersection!==st.numIntersection)||F.vertexAlphas!==qt||F.vertexTangents!==le||F.morphTargets!==Ct||F.morphNormals!==he||F.morphColors!==C||F.morphTargetsCount!==ft||F.numLightProbeGrids!==ns(E.state.lightProbeGridArray)?Pt=!0:(F.outputColorSpace!==bt||F.toneMapping!==Q)&&(ue=!0):(Pt=!0,F.__version=W.version);let ae=F.currentProgram;(Pt===!0||ue===!0)&&(ae=ue===!0?Re(W,D,Y,bt,Q):bn(W,D,Y),H&&W.isNodeMaterial&&H.onUpdateProgram(W,ae,F));let zt=!1,ne=!1,te=!1,Vt=ae.getUniforms(),Qt=F.uniforms;if(wt.useProgram(ae.program)&&(zt=!0,ne=!0,te=!0),W.id!==k&&(k=W.id,ne=!0),zt||Z!==M){wt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Vt.setValue(N,"projectionMatrix",M.projectionMatrix),Vt.setValue(N,"viewMatrix",M.matrixWorldInverse);let Jt=Vt.map.cameraPosition;Jt!==void 0&&Jt.setValue(N,Ne.setFromMatrixPosition(M.matrixWorld)),Ae.logarithmicDepthBuffer&&Vt.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Vt.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),Z!==M&&(Z=M,ne=!0,te=!0)}if(F.needsLights&&(ot.state.sunShadowMap.length>0&&Vt.setValue(N,"sunShadowMap",ot.state.sunShadowMap,Wt),ot.state.directionalShadowMap.length>0&&Vt.setValue(N,"directionalShadowMap",ot.state.directionalShadowMap,Wt),ot.state.spotShadowMap.length>0&&Vt.setValue(N,"spotShadowMap",ot.state.spotShadowMap,Wt),ot.state.pointShadowMap.length>0&&Vt.setValue(N,"pointShadowMap",ot.state.pointShadowMap,Wt)),Y.isSkinnedMesh){Vt.setOptional(N,Y,"bindMatrix"),Vt.setOptional(N,Y,"bindMatrixInverse");let At=Y.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),Vt.setValue(N,"boneTexture",At.boneTexture,Wt))}Y.isBatchedMesh&&(Vt.setOptional(N,Y,"batchingTexture"),Vt.setValue(N,"batchingTexture",Y._matricesTexture,Wt),Vt.setOptional(N,Y,"batchingIdTexture"),Vt.setValue(N,"batchingIdTexture",Y._indirectTexture,Wt),Vt.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Vt.setValue(N,"batchingColorTexture",Y._colorsTexture,Wt));let Gt=j.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&$.update(Y,j,ae),(ne||F.receiveShadow!==Y.receiveShadow)&&(F.receiveShadow=Y.receiveShadow,Vt.setValue(N,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&D.environment!==null&&(Qt.envMapIntensity.value=D.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=$0()),ne){if(Vt.setValue(N,"toneMappingExposure",I.toneMappingExposure),F.needsLights&&rs(Qt,te),Mt&&W.fog===!0&&vt.refreshFogUniforms(Qt,Mt),vt.refreshMaterialUniforms(Qt,W,ct,It,E.state.transmissionRenderTarget[M.id]),F.needsLights&&F.numLightProbeGrids>0){let At=A,Jt=0;for(let me of E.state.lightProbeGridArray)me.texture!==null&&(At.textures[Jt]=me.texture,At.min[Jt]=me.boundingBox.min,At.max[Jt]=me.boundingBox.max,At.resolution[Jt]=me.resolution,Jt++);for(let me in At)At[me].length=Jt;Qt.probesSH.value=At.textures,Qt.probesMin.value=At.min,Qt.probesMax.value=At.max,Qt.probesResolution.value=At.resolution}Os.upload(N,is(F),Qt,Wt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Os.upload(N,is(F),Qt,Wt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Vt.setValue(N,"center",Y.center),Vt.setValue(N,"modelViewMatrix",Y.modelViewMatrix),Vt.setValue(N,"normalMatrix",Y.normalMatrix),Vt.setValue(N,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let At=W.uniformsGroups;for(let Jt=0,me=At.length;Jt<me;Jt++){let oe=At[Jt];Ht.update(oe,ae),Ht.bind(oe,ae)}}return ae}function rs(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Vr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,D,j){let W=Zt.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Zt.get(M.texture).__webglTexture=D,Zt.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let j=Zt.get(M);j.__webglFramebuffer=D,j.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,j=0){q=M,U=D,z=j;let W=null,Y=!1,Mt=!1;if(M){let bt=Zt.get(M);if(bt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(N.FRAMEBUFFER,bt.__webglFramebuffer),et.copy(M.viewport),tt.copy(M.scissor),ut=M.scissorTest,wt.viewport(et),wt.scissor(tt),wt.setScissorTest(ut),k=-1;return}else if(bt.__webglFramebuffer===void 0)Wt.setupRenderTarget(M);else if(bt.__hasExternalTextures)Wt.rebindTextures(M,Zt.get(M.texture).__webglTexture,Zt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let qt=M.depthTexture;if(bt.__boundDepthTexture!==qt){if(qt!==null&&Zt.has(qt)&&(M.width!==qt.image.width||M.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(M)}}let Tt=M.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(Mt=!0);let Nt=Zt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Nt[D])?W=Nt[D][j]:W=Nt[D],Y=!0):M.samples>0&&Wt.useMultisampledRTT(M)===!1?W=Zt.get(M).__webglMultisampledFramebuffer:Array.isArray(Nt)?W=Nt[j]:W=Nt,et.copy(M.viewport),tt.copy(M.scissor),ut=M.scissorTest}else et.copy(Ot).multiplyScalar(ct).floor(),tt.copy(pe).multiplyScalar(ct).floor(),ut=mt;if(j!==0&&(W=K),wt.bindFramebuffer(N.FRAMEBUFFER,W)&&wt.drawBuffers(M,W),wt.viewport(et),wt.scissor(tt),wt.setScissorTest(ut),Y){let bt=Zt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,bt.__webglTexture,j)}else if(Mt){let bt=D;for(let Tt=0;Tt<M.textures.length;Tt++){let Nt=Zt.get(M.textures[Tt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Tt,Nt.__webglTexture,j,bt)}}else if(M!==null&&j!==0){let bt=Zt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bt.__webglTexture,j)}k=-1};function An(M){let D=Zt.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=Ae.textureFormatReadable(M.format),D.__typeReadable=Ae.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,j,W,Y,Mt,Ut,bt=0){if(!(M&&M.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Zt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Tt=Tt[Ut],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){wt.bindFramebuffer(N.FRAMEBUFFER,Tt);try{let Nt=M.textures[bt],qt=Nt.format,le=Nt.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+bt);let Ct=An(Nt);if(Ct.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-W&&j>=0&&j<=M.height-Y&&N.readPixels(D,j,W,Y,xt.convert(qt),xt.convert(le),Mt)}finally{let Nt=q!==null?Zt.get(q).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(M,D,j,W,Y,Mt,Ut,bt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Zt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Tt=Tt[Ut],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(D>=0&&D<=M.width-W&&j>=0&&j<=M.height-Y){wt.bindFramebuffer(N.FRAMEBUFFER,Tt);let Nt=M.textures[bt],qt=Nt.format,le=Nt.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+bt);let Ct=An(Nt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,he),N.bufferData(N.PIXEL_PACK_BUFFER,Mt.byteLength,N.STREAM_READ),N.readPixels(D,j,W,Y,xt.convert(qt),xt.convert(le),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let C=q!==null?Zt.get(q).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,C);let Q=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Yh(N,Q,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,he),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(he),N.deleteSync(Q),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,j=0){let W=Math.pow(2,-j),Y=Math.floor(M.image.width*W),Mt=Math.floor(M.image.height*W),Ut=D!==null?D.x:0,bt=D!==null?D.y:0;Wt.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Ut,bt,Y,Mt),wt.unbindTexture()},this.copyTextureToTexture=function(M,D,j=null,W=null,Y=0,Mt=0){let Ut,bt,Tt,Nt,qt,le,Ct,he,C,Q=M.isCompressedTexture?M.mipmaps[Mt]:M.image;if(j!==null)Ut=j.max.x-j.min.x,bt=j.max.y-j.min.y,Tt=j.isBox3?j.max.z-j.min.z:1,Nt=j.min.x,qt=j.min.y,le=j.isBox3?j.min.z:0;else{let Vt=Math.pow(2,-Y);Ut=Math.floor(Q.width*Vt),bt=Math.floor(Q.height*Vt),M.isDataArrayTexture?Tt=Q.depth:M.isData3DTexture?Tt=Math.floor(Q.depth*Vt):Tt=1,Nt=0,qt=0,le=0}W!==null?(Ct=W.x,he=W.y,C=W.z):(Ct=0,he=0,C=0);let J=xt.convert(D.format),ft=xt.convert(D.type),F;D.isData3DTexture?(Wt.setTexture3D(D,0),F=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Wt.setTexture2DArray(D,0),F=N.TEXTURE_2D_ARRAY):(Wt.setTexture2D(D,0),F=N.TEXTURE_2D),wt.activeTexture(N.TEXTURE0),wt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),wt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),wt.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let ot=wt.getParameter(N.UNPACK_ROW_LENGTH),Pt=wt.getParameter(N.UNPACK_IMAGE_HEIGHT),ue=wt.getParameter(N.UNPACK_SKIP_PIXELS),ae=wt.getParameter(N.UNPACK_SKIP_ROWS),zt=wt.getParameter(N.UNPACK_SKIP_IMAGES);wt.pixelStorei(N.UNPACK_ROW_LENGTH,Q.width),wt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Q.height),wt.pixelStorei(N.UNPACK_SKIP_PIXELS,Nt),wt.pixelStorei(N.UNPACK_SKIP_ROWS,qt),wt.pixelStorei(N.UNPACK_SKIP_IMAGES,le);let ne=M.isDataArrayTexture||M.isData3DTexture,te=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let Vt=Zt.get(M),Qt=Zt.get(D),Gt=Zt.get(Vt.__renderTarget),At=Zt.get(Qt.__renderTarget);wt.bindFramebuffer(N.READ_FRAMEBUFFER,Gt.__webglFramebuffer),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Jt=0;Jt<Tt;Jt++)ne&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Zt.get(M).__webglTexture,Y,le+Jt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Zt.get(D).__webglTexture,Mt,C+Jt)),N.blitFramebuffer(Nt,qt,Nt+Ut,qt+bt,Ct,he,Ct+Ut,he+bt,N.DEPTH_BUFFER_BIT,N.NEAREST);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||M.isRenderTargetTexture||Zt.has(M)){let Vt=Zt.get(M),Qt=Zt.get(D);wt.bindFramebuffer(N.READ_FRAMEBUFFER,R),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let Gt=0;Gt<Tt;Gt++)ne?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.__webglTexture,Y,le+Gt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Vt.__webglTexture,Y),te?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qt.__webglTexture,Mt,C+Gt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qt.__webglTexture,Mt),Y!==0?N.blitFramebuffer(Nt,qt,Nt+Ut,qt+bt,Ct,he,Ct+Ut,he+bt,N.COLOR_BUFFER_BIT,N.NEAREST):te?N.copyTexSubImage3D(F,Mt,Ct,he,C+Gt,Nt,qt,Ut,bt):N.copyTexSubImage2D(F,Mt,Ct,he,Nt,qt,Ut,bt);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else te?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(F,Mt,Ct,he,C,Ut,bt,Tt,J,ft,Q.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(F,Mt,Ct,he,C,Ut,bt,Tt,J,Q.data):N.texSubImage3D(F,Mt,Ct,he,C,Ut,bt,Tt,J,ft,Q):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Mt,Ct,he,Ut,bt,J,ft,Q.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Mt,Ct,he,Q.width,Q.height,J,Q.data):N.texSubImage2D(N.TEXTURE_2D,Mt,Ct,he,Ut,bt,J,ft,Q);wt.pixelStorei(N.UNPACK_ROW_LENGTH,ot),wt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pt),wt.pixelStorei(N.UNPACK_SKIP_PIXELS,ue),wt.pixelStorei(N.UNPACK_SKIP_ROWS,ae),wt.pixelStorei(N.UNPACK_SKIP_IMAGES,zt),Mt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(F),wt.unbindTexture()},this.initRenderTarget=function(M){Zt.get(M).__webglFramebuffer===void 0&&Wt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Wt.setTextureCube(M,0):M.isData3DTexture?Wt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Wt.setTexture2DArray(M,0):Wt.setTexture2D(M,0),wt.unbindTexture()},this.resetState=function(){U=0,z=0,q=null,wt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};function tx(i){let t=[],e=[],n=[],s=(o,l,c,h,f,u)=>{t.push(o,l,c),e.push(h,f,u)};for(let o=0;o<(i?4:9);o++){let l=2.39996323*o,c=Math.sin(l),h=Math.cos(l),f=o*4.18+.9,u=Math.sin(f),d=Math.cos(f),g=.028+.059*(7*o%9)/8,_=.122+.095*((5*o+3)%11)/10,m=g*c,p=g*h,y=.017+.005*(o%3),b=u*(.049+.004*o),A=d*(.049+.004*o),S=t.length/3;s(m-d*y,0,p+u*y,.058,.115,.027),s(m+d*y,0,p-u*y,.075,.129,.024),s(m+b*.29-d*y*.54,_*.63,p+A*.29+u*y*.54,.21,.342,.068),s(m+b*.29+d*y*.54,_*.63,p+A*.29-u*y*.54,.24,.39,.095),s(m+b,_,p+A,.5,.61,.185),n.push(S,S+1,S+2,S+2,S+1,S+3,S+2,S+3,S+4)}let r=new Fe;r.setAttribute("position",new Le(t,3)),r.setAttribute("color",new Le(e,3)),r.setIndex(n);let a=[];for(let o=0;o<t.length;o+=3)a.push(0,1,0);return r.setAttribute("normal",new Le(a,3)),r}function Lu(i,t,e){let n=[],s=new ze,r=new Yt,a={value:0},o,l;function c(h){o||(o=tx(t),l=new sn({vertexColors:!0,side:ke}),l.onBeforeCompile=u=>{e(u),u.uniforms.growth=a,u.vertexShader=`uniform float growth;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y*=growth*(1.-smoothstep(52.,106.,distance(cameraPosition,instanceMatrix[3].xyz)));`),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal*=faceDirection;`)});let f=new vn(o,l,h.length/2);for(let u=0;u<h.length;u+=2){let d=h[u],g=h[u+1],_=Math.imul(Math.round(d*203),728513)^Math.imul(Math.round(g*265),492103),m=.5+.25*Math.sin(d*1.2+g*.71)+.25*Math.sin(g*2.3-d*.69),p=.76+.24*(_>>>8&255)/255;s.position.set(d,.072,g),s.rotation.y=(_&255)*.02454369,s.scale.set(p,p*(.73+.72*m),p),s.updateMatrix(),f.setMatrixAt(u/2,s.matrix);let y=.67+.36*(_>>>16&255)/255;r.setRGB(y,y*.95+.058,y*.8),f.setColorAt(u/2,r)}return f.receiveShadow=!0,i.add(f),f}return{add(h){h?.length&&n.push({points:h})},update(h){if(n.length){a.value=1-Yi.smoothstep(h,64,103);for(let f of n)!f.mesh&&a.value&&(f.mesh=c(f.points)),f.mesh&&(f.mesh.visible=a.value>0)}},reset(){n.length=0},dispose(){o?.dispose(),l?.dispose()}}}function ex(i){let{position:t,color:e}=i.attributes,n=i.index.array,s=[],r=[],a=[],o=[],l=[],c=new G,h=c.clone(),f=c.clone(),u=c.clone(),d=c.clone(),g=8426,_=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;for(let p=0;p<n.length;p+=3){let y=n[p];if(e.getY(y)<=e.getX(y))continue;c.fromBufferAttribute(t,y),h.fromBufferAttribute(t,n[p+1]).sub(c),f.fromBufferAttribute(t,n[p+2]).sub(c),u.crossVectors(h,f);let b=Math.floor(u.length()*112+_());if(b){u.normalize();for(let A=0;A<b;A++){let S=_(),E=_();S+E>1&&(S=1-S,E=1-E),d.copy(c).addScaledVector(h,S).addScaledVector(f,E);let x=_()*Math.PI*2,w=.42+.48*d.y+.25*u.y+.4*(_()-.5),O=u.x*.74,I=u.y*.74+.49,L=u.z*.74;for(let H=-1;H<=1;H++){let K=x+H*1.36,R=.021+.024*_(),B=w*(.71+.48*_()),U=(u.x*.79+Math.cos(K)*.69)*R,z=(u.y*.58+_()-.5)*R,q=(u.z*.79+Math.sin(K)*.69)*R,k=.22+.14*_(),Z=-Math.sin(K)*R*k,et=Math.cos(K)*R*k,tt=s.length/3;for(let ut=0;ut<4;ut++){let V=ut===0?0:ut===3?1:.51,at=ut===1?-1:ut===2?1:0,dt=B*(.49+.76*V);s.push(d.x,d.y,d.z),o.push(V*U+at*Z,V*z+Math.abs(at)*.11*R,V*q+at*et),r.push((.058+.078*V)*dt,(.187+.075*V)*dt,.048*dt),a.push(O,I,L)}l.push(tt,tt+1,tt+2,tt+2,tt+1,tt+3)}}}}let m=new Fe;for(let[p,y]of Object.entries({position:s,color:r,normal:a,tip:o}))m.setAttribute(p,new Le(y,3));return m.setIndex(l),m.normalizeNormals(),m.computeBoundingSphere(),m.boundingSphere.radius+=.12,m}function Du(i,t){let e=[],n=[],s=new _e,r=new Yt,a=6,o=new G,l=new hn,c,h,f;function u(){h??(h=ex(e[0].mesh.geometry)),f||(f=new sn({side:ke,vertexColors:!0}),f.onBeforeCompile=d=>{t(d),d.vertexShader=`attribute vec3 tip;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=tip*(1.-smoothstep(29.,64.,distance(cameraPosition,instanceMatrix[3].xyz)));`),d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal*=faceDirection;`)}),c=new vn(h,f,a),c.receiveShadow=!0,i.add(c)}return{add(d){for(let g=0;g<d.count;g++)d.getMatrixAt(g,s),e.push({mesh:d,i:g,h:s.elements[5],foot:new G().setFromMatrixPosition(s),d:0})},update(d,g){if(c&&(c.visible=!1),!e.length||g>110)return;l.copy(d.quaternion).invert();let _=Math.tan(d.fov*Math.PI/360);for(let y of e){if(o.subVectors(y.foot,d.position),y.d=o.lengthSq(),y.d>=4096)continue;let b=y.h;o.y+=.65*b,o.applyQuaternion(l),(o.z>b||Math.abs(o.y)>b-o.z*_||Math.abs(o.x)>b*(1+_*d.aspect)-o.z*_*d.aspect)&&(y.d=1/0)}if(e.sort((y,b)=>y.d-b.d),e[0].d>=4096)return;c||u();let m=0,p=!1;for(;m<a&&m<e.length&&e[m].d<4096;){let y=e[m];if(y===n[m]){m++;continue}p=!0,n[m]=y,y.mesh.getMatrixAt(y.i,s),y.mesh.getColorAt(y.i,r),c.setMatrixAt(m,s),c.setColorAt(m,r),m++}c.visible=!0,!(!p&&m===c.count)&&(c.count=m,p&&(c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0),c.computeBoundingSphere())},reset(){n.length=e.length=0,c=null},dispose(){h?.dispose(),f?.dispose()}}}var Mn=Uint8Array,zs=Uint16Array,nx=Int32Array,Nu=new Mn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Uu=new Mn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ix=new Mn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Fu=function(i,t){for(var e=new zs(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new nx(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Ou=Fu(Nu,2),Bu=Ou.b,sx=Ou.r;Bu[28]=258,sx[258]=28;var zu=Fu(Uu,0),rx=zu.b,NM=zu.r,xc=new zs(32768);for(Se=0;Se<32768;++Se)fi=(Se&43690)>>1|(Se&21845)<<1,fi=(fi&52428)>>2|(fi&13107)<<2,fi=(fi&61680)>>4|(fi&3855)<<4,xc[Se]=((fi&65280)>>8|(fi&255)<<8)>>1;var fi,Se,Ur=(function(i,t,e){for(var n=i.length,s=0,r=new zs(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new zs(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new zs(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[xc[f]>>l]=c}else for(o=new zs(n),s=0;s<n;++s)i[s]&&(o[s]=xc[a[i[s]-1]++]>>15-i[s]);return o}),Fr=new Mn(288);for(Se=0;Se<144;++Se)Fr[Se]=8;var Se;for(Se=144;Se<256;++Se)Fr[Se]=9;var Se;for(Se=256;Se<280;++Se)Fr[Se]=7;var Se;for(Se=280;Se<288;++Se)Fr[Se]=8;var Se,ku=new Mn(32);for(Se=0;Se<32;++Se)ku[Se]=5;var Se;var ax=Ur(Fr,9,1);var ox=Ur(ku,5,1),mc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},zn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},gc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},lx=function(i){return(i+7)/8|0},cx=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Mn(i.subarray(t,e))};var hx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],kn=function(i,t,e){var n=new Error(t||hx[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,kn),!e)throw n;return n},ux=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new Mn(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new Mn(s*3));var c=function(Ot){var pe=e.length;if(Ot>pe){var mt=new Mn(Math.max(pe*2,Ot));mt.set(e),e=mt}},h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,g=t.d,_=t.m,m=t.n,p=s*8;do{if(!d){h=zn(i,f,1);var y=zn(i,f+1,3);if(f+=3,y)if(y==1)d=ax,g=ox,_=9,m=5;else if(y==2){var E=zn(i,f,31)+257,x=zn(i,f+10,15)+4,w=E+zn(i,f+5,31)+1;f+=14;for(var O=new Mn(w),I=new Mn(19),L=0;L<x;++L)I[ix[L]]=zn(i,f+L*3,7);f+=x*3;for(var H=mc(I),K=(1<<H)-1,R=Ur(I,H,1),L=0;L<w;){var B=R[zn(i,f,K)];f+=B&15;var b=B>>4;if(b<16)O[L++]=b;else{var U=0,z=0;for(b==16?(z=3+zn(i,f,3),f+=2,U=O[L-1]):b==17?(z=3+zn(i,f,7),f+=3):b==18&&(z=11+zn(i,f,127),f+=7);z--;)O[L++]=U}}var q=O.subarray(0,E),k=O.subarray(E);_=mc(q),m=mc(k),d=Ur(q,_,1),g=Ur(k,m,1)}else kn(1);else{var b=lx(f)+4,A=i[b-4]|i[b-3]<<8,S=b+A;if(S>s){l&&kn(0);break}o&&c(u+A),e.set(i.subarray(b,S),u),t.b=u+=A,t.p=f=S*8,t.f=h;continue}if(f>p){l&&kn(0);break}}o&&c(u+131072);for(var Z=(1<<_)-1,et=(1<<m)-1,tt=f;;tt=f){var U=d[gc(i,f)&Z],ut=U>>4;if(f+=U&15,f>p){l&&kn(0);break}if(U||kn(2),ut<256)e[u++]=ut;else if(ut==256){tt=f,d=null;break}else{var V=ut-254;if(ut>264){var L=ut-257,at=Nu[L];V=zn(i,f,(1<<at)-1)+Bu[L],f+=at}var dt=g[gc(i,f)&et],It=dt>>4;dt||kn(3),f+=dt&15;var k=rx[It];if(It>3){var at=Uu[It];k+=gc(i,f)&(1<<at)-1,f+=at}if(f>p){l&&kn(0);break}o&&c(u+131072);var ct=u+V;if(u<k){var Bt=r-k,de=Math.min(k,ct);for(Bt+u<0&&kn(3);u<de;++u)e[u]=n[Bt+u]}for(;u<ct;++u)e[u]=e[u-k]}}t.l=d,t.p=tt,t.b=u,t.f=h,d&&(h=1,t.m=_,t.d=g,t.n=m)}while(!h);return u!=e.length&&a?cx(e,0,u):e.subarray(0,u)};var fx=new Mn(0);var dx=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&kn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},px=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Go(i,t){var e=dx(i);return e+8>i.length&&kn(6,"invalid gzip data"),ux(i.subarray(e,-8),{i:2},t&&t.out||new Mn(px(i)),t&&t.dictionary)}var mx=typeof TextDecoder<"u"&&new TextDecoder,gx=0;try{mx.decode(fx,{stream:!0}),gx=1}catch{}function Vu(i,t,e,n,s){let r=t?null:Du(i,n),a=[],o=new sn({vertexColors:!0,side:ke}),l=new ze,c=new Yt;function h(u){if(a[u])return a[u];let d=Go(Uint8Array.from(atob(vx[u]),x=>x.charCodeAt(0))),g=new DataView(d.buffer,d.byteOffset,d.length),_=g.getUint16(0,!0),m=g.getUint16(2,!0)*3,p=new Float32Array(_*3),y=new Uint8Array(_*3),b=new Uint16Array(m),A=xx.map(x=>new Yt(x).toArray().map(w=>Math.round(w*255))),S=4;for(let x=0;x<_;x++)p[3*x]=(d[S++]-128)/192,p[3*x+1]=(d[S++]-16)/184,p[3*x+2]=(d[S++]-128)/192,y.set(A[d[S++]],3*x);for(let x=0;x<m;x++,S+=2)b[x]=g.getUint16(S,!0);let E=a[u]=new Fe;return E.setAttribute("position",new Pe(p,3)),E.setAttribute("color",new Pe(y,3,!0)),E.setIndex(new Pe(b,1)),E.computeVertexNormals(),E}o.onBeforeCompile=u=>{n(u),u.uniforms.dark=e,u.uniforms.grain={value:s},u.vertexShader=`varying vec3 twig;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
twig=position;`),u.fragmentShader=`varying vec3 twig;uniform float dark;uniform sampler2D grain;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 sprig=twig.xz+twig.y*vec2(.59,.86);
   float mass=texture2D(grain,sprig*.144).r;
   float tip=texture2D(grain,twig.xy*.465-twig.z*vec2(.26,.32)).r;
   float mottle=texture2D(grain,twig.zy*.39+twig.x*vec2(.12,.4)).r;
   float light=smoothstep(.33,1.19,twig.y);
   float leaf=smoothstep(.002,.017,diffuseColor.g-diffuseColor.r);
   float gaps=.38*tip+.28*mottle+.34*mass;
   float fleck=smoothstep(.33,.7,gaps);
   vec3 shade=outgoingLight*(.52+.3*light+.625*fleck);
   shade+=vec3(.112,.099,.027)*smoothstep(.61,.85,gaps)*(.39+.55*light)*(1.-dark);
   shade+=vec3(.017,.034,.012)*(.27+.72*fleck)*(1.-dark*.6);
   float closeUp=1.-smoothstep(34.,92.,eyeRange);
   vec3 bark=outgoingLight*(.71+.52*mass);
   if(closeUp>0.){
    // Grooves run vertically along the trunk. Fine mottling between
    // surface leaves breaks up the large, rounded masses behind them.
    vec2 flutes=vec2(twig.x*1.77+twig.z*1.16,twig.y*.27);
    float ridge=texture2D(grain,flutes+mass*.011).r;
    float spot=texture2D(grain,twig.xy*1.34+twig.zy*vec2(.76,.61)).r;
    float crown=texture2D(grain,twig.xz*1.58+twig.yy*vec2(-.47,.64)).r;
    bark*=1.+closeUp*(.71*(ridge-.48)+.52*(spot-.5));
    bark+=vec3(.024,.022,.019)*ridge*closeUp*(1.-dark);
    shade*=1.+closeUp*(.69*(spot-.54)+.62*(crown-.53));
   }
   outgoingLight=mix(bark,shade,leaf);
   #include <opaque_fragment>`)};function f(u){if(!u?.length)return;let d=[[],[],[]];for(let g=0;g<u.length;g+=3){let _=u[g],m=u[g+1],p=_*_+m*m,y=t?2:p<135**2&&d[0].length<15?0:p<255**2&&d[1].length<60?1:2;d[y].push(g)}d.forEach((g,_)=>{if(!g.length)return;let m=new vn(h(_),o,g.length);g.forEach((p,y)=>{let b=u[p],A=u[p+1],S=u[p+2],E=Math.imul(Math.round(b*241),34579)^Math.imul(Math.round(A*314),79811),x=(E&255)/255,w=(E>>>8&255)/255,O=(E>>>16&255)/255;l.position.set(b,0,A),l.rotation.y=x*6.283,l.scale.set(S*(.79+.133*w),S*(.92+.11*O),S*(.75+.17*x)),l.updateMatrix(),m.setMatrixAt(y,l.matrix),c.setRGB(.57+.55*O,.68+.28*w,1.12-.54*O),m.setColorAt(y,c)}),m.castShadow=m.receiveShadow=!0,i.add(m),_||r?.add(m)})}return{add:f,update:(u,d)=>r?.update(u,d),reset:()=>r?.reset(),dispose(){r?.dispose(),a.forEach(u=>u.dispose()),o.dispose()}}}var xx=[4470055,6377017,8678218,1982515,2512955,3500097,4750146,6262846,7905093,9942870],vx=["H4sIAAAAAAACEyWWZ3xVZbaH17tz9t4HREXsvWJHpYqFLiAgCb2FXgIB0ghJSDnp9ZCcNNJOCklIr4R0IKGEQCiCjRnbqHPv6HjHGUfHcdRru8/O/bCetZ73/9/5xC/kivpCS9YiJEoLVwe0OC1GS1UpWqIkjo2S6LGRKnIsb2OTVNLYeEnxjJE4r2gV45WgJXilqFTPRImNDJeoyHAVERmlOSJjVGykQ1K6YySpO1oldsdqSd3xKqU7TpK8YiVuWZxKWJKkFW8MlcItYcq9KUJrTgyVxuRQ1ZQUrp3NcMhpV7Q6kxHz/53NYap4c7jWkuYtzU5v1eJcr9VsPuBxen+ErTlooy0jyMfDtSfN42hwoX49xtdojFmoJ6T62LKT8vSzKYeNyyVbjarClUZ2cZjekHfIuFrkNNtrQ83GgE0ePdErPMojlthKHXttvREBHn2ps/WcVE/9iDNEH0rbq7fkzzRK8tcaRwsDjcH8VebRqjVmf1iU7WKMU7+UEGQciw/Q2xyp+kdpTuNK5najNj3Y6Mo8ZL5fEms/595tthXHGRfc+eZgZaw9cV20xK6JVfHrE7Q9u0Nkp2+Y8t0Trnln75K1Wb5qXc4ebUnRSvEqXKW8ilZru/eE0glVvrvDtfn5UTIvL0rNz3Nom/f6eSwIW217Ldyh+0Sm2qIignW/0KUek51rjGnOdCMgO1dPc221bc+ebkxp2GG8Xpto7K0N1/0bVuqLK+cYK9p8zIWRkR5TEyI8FiRm2rYkOmyLEnZ6PJefaizNzte35wbr0wo265OOZBrLKp36kiP+xsSafcbspmhzacJa27L0+fp013rDKz3Atj1jjT63aKYxJW+zsdYdYO4q9jSn18w1Z9XsMDdWrTe8q2faPVuW2WO2xknithgV4+PQnIEF4grKV87gQ9rBvHrJyK9TBwtqteTSU5Ja1q+Sy/q0jKBD4gzOU+lBBVqdu1Zqi2tVnbtOcwZV2pxxA3q1o053O9L1/Qlpun9Mo16QdVXvLqgyCvLjDJ+cHGNn3qBRXTdk1tVUmumNB+17G+vN2OpLpqu31V4VW2M76jpma3MWGPlp+Xquq0M/V9xmdrhdRmaJ2yhxnzIGmqrttQ25ZkFTo72l6ZTZ1NZgT009oTtc5408a7KajfBDrYbj8HWj0n3OdJXXGAElnWZq4x/tRfV9Znxzkz2o+Zw9qe3siLg9URLl71Cx/rFaSoSPJEbtVClRvlruYW/JqvBWORUbtOpaT6mq81LVdUu0lEg6kXQcvlp01QKJqlqgHNULtczILR4Vqa/bHKnzbYEHd+rO9DhbY7KfraJ4khFU9qoe6A7RS0oTjFOHt+h5vZON/b2L9PguP72+19/oPr7IzBtYaUY7F3s48qfqvvns3K0e2QVv6MEV4/VtR1bqKTXb9fzaWTa/tpfMoO6VhrNjmZnWNUGP7J9rVuQssXWWeemH3TP1jMJltspCH9vJmhl6QcMUw1nvbbRW7zA6Oqab+V2zjJLOTfae7tVmXd9ie1QI/+bDHcoRFq7tTMgQ36R0tTMxTVtRmyOr6rPVirpMbXqrS2YcdanpRzM036SD4pN4UPkmZGhrmptkdVOTWtPUrHknZNpm5uTaVuQ268HZpbbAvCjd89B+27iqWmNt3Qk9ts6t+9X56pMr9xkv9rcam/qPmkGnXeay/kDzheMppueVXPva7HrbYne3sau4Q9/hLjIWl5ToS1uGjP11x/QttdnGjNpqY82J86Zvf7O5/HiJffbxdmPVuTb77KJMffKRRGNKVZmxvMZtelbGGY82p5hTW+rMNS2HzPnNoebj/Vkjph8vty85lTxiUn+E+fJg+ojYWH6fxkeq6JgYrcgVJ/lZ8aogI0mrb3dJbUemqjuWrXWfKJeukxWq60SlVpRBJzNeFWYmab3d4dLdE656eiK0SleG7WRJhd5dHm0UFAXYko+49OLSBuO99hJ9oHO3ebBtjxndWWLUtx83rl52mT2DAfbMC/H2vMs15skrx8zW93LsHaWRtksN4bajVT56WZND76zN1t/p9DcaO7aYZb1J+kB7tnHx7HZ747k9ZtuFFPPqxQSz7+0we0d1qd7b1mIMNrnNlhanXtFUqZ/v7Tavncwx6k6mmKUnWswrg632gfM59toh94iWwU6z51r1iNiMZI/yqv22/Ye32laXxdlCymttJWXlHjWt63T/tlX8DnLpSe1tek9PgV5wydPwvbLN2PtmnlH8TpXe/uYBI/2zCDOpK05SeuNUcne05j/kkICLUcp/KFLb1xxt23HcT9/a59Ljel16TE+gvnzIz9x8wW0eHHLqkRe26ss/DLf7/SHLSLgeYex5b7O5+7Nw+/D/R72x/Lx4rfBqqhRcTVOFV51aXnuSraivUK87E6e7TgXo8X1OveFqmdH0VoiefNXPcLzlNlo+zjcrPjtgT/0s0cz5tNLu/jzDLqLEEGF0Lk1MaGKaeIgd2jEPsckIOAKz0dWhjun0boA3yEguU0bBUZhJ70Z4I2andxO8CbO+GAlHYiPpjYaj5WauUXILvAUbRW8MHIPdSO9WeCtmfXEzvBm7md7t8Ha5jesWuQPegd1C7054JzaG3l3wLsz64jZ4G3a33CP3w/vlPq575QH4AHYvb/fB+7D78IfgQ/Ig1wPyMHwYs5IH4YPYg/ij8FF5hOtheQw+hlnJI/ARbKw8Lk/Bp+RJrifkafg09gRvT8InsWdknDwLn2M/I8+zn5EX2M/w+gIzTibACTKe6zmZCCdiz9GYBCdhz9ObDCdj1hfj4XhsPL0X4YsyhWuiTIVTsYn0XoIvYZPovQxfxqwvpsAp2BR6rzBT4VSyV5iXoZW8Iq/KdJkGZ7BflZnsV/GZzHSZDWfLLK4ZMgfOwWaQvQZfw6zWLDgLm0U2D86TuVxzZD6cj80hex2+jlmtuXAuNpdsATMfzscXDL8tkIXyhiyCi9kLxZO9EPdk3pAlcIl4cS2WpXAptphsGVyGWS0v6IV5ka2AK2Q511JZCVdiS8lWwVWY1VoOl2PLyVYzK+FKfPXw22pZI2tlPVwv3lzrZAPcgK3jzRt6Y974JrhJNnJtkM1wM2YlG+FGbCO+FW6VLVybZRvchlnJFrgF2y47ZBfcJTu5fMQX+mI+vO2EO7Hdslf2QD/2bvFn75YA9m5eA5i9EgSDJJDLT/bBfZgfjWAYjPnT2w/3Y9YXgTAQC6QXCkMlhGufhMEwbB+9A/AAFkwvHIZj1hchMAQLoRfBhMEwsggmHFpJhESKQ6JgNDtSYtiReAzjkDgYJ7Fc0RIP47FosgSYgFmtWBiL8Ze6JMEkSeSKl2SYjMWTpcAUzGolwkQskSyVSYbJeOrwW6qkyUFxwnR2mmSw0/AM5qBkwkxxcaVLFszC0smyYTZmtVzQhbnIcmGu5HBlySF4CMsiy4N5mNXKgTlYDlk+cwgewvOH3/KlQAqlGBaLm6tISmAJVsSbG7oxN14Gy6SUq0QOw8OYlZTCUqwUr4AVUs51WCphJWYl5bAcOyJVUgtrpYarWupgHVbNWw2sweqlURpgE7temtn10sKu57WFaZSj8Ki0cjVJG2zDmmgcg8ewZnrtsB2zvmiFrVgrvU7YKR1cbdIFu7A2et2wGztGrwf2YNYXHbAD66DXy3TBLrJepgdaSa8cl5NyAvaxj0s/+zjez5yU0/C0nOLqkzPwDNZHdhaexazWKXgKO0V2Dp6TAa4zMggHsTNk5+F5zGoNwAFsgOwCMwgH8QvDbxdkSC7JRXiZPSRX2EP4FeaSXIVX5U2uy3INXsMuk70F38Ks1pvwTexNsnfgO/I21zV5F76LXSN7D76HWa234dvY22TXmXfhu/j14bfr8gf5o3wIP5QPuN6Xj+BH2Pu8fQA/wD7A/wT/JB9zfSSfwE8wK/kYfox9jH8GP5NPuT6RP8M/Y1byKfwU+y/5b/kCfiGfc/1F/gr/iv2Ft8/h59iX8jf5H/gV+0v5O/tL+Qf7S17/wfxN/gn/KV9zfSXfwG+wr2h8C7/F/k7vX/BfmPXF1/Br7Gt6/4b/lu+4vpHv4ffYN/T+A/+DfUvvB/gDZn3xHfwO+47ej8z38HuyH5kfoJX8KD/Jz/K/8Bf2T/Ir+yf8V+Zn+R3+Lr9x/cKfYT8zv3P9Kkr9woiyWr/hv2G/0fSAHkqjJcoGbcqDllI61HmxWhrUMI3MYGzQhhvDb4Yy1QhlhyPZprqBbeI3MCPUjfBGNYprpLoJ3oSNJLsZ3oxZrVFwFDaK7BZ4ixrNdZMaA8dgN5HdCm/FrNZoOBobTXYbMwaOwW8bfrtN3a7uUHfDu9VdXHeqe+A92J283QXvwu7C74P3qXu57lH3w/sxK7kX3ovdiz8IH1QPcN2vHoIPYVbyAHwAe1g9osbCseoxrkfV4/Bx7FHeHoOPYU+op9ST8Gn2E+oZ9hPqWfYTvD7LPKWeg8+pcVxPq+fh89jTNF6AL2DP0BsPx2PWF+PgOGwcvYlwoprA9byaBCdhz9ObDCdjL9CbAqdg1hcT4ARsAr0XmUlwEtmLzBRoJS+qqepl9RJ8hT1Vvcqeir/KvKymw+lqGtcragacgb1CNhPOxKzWNDgNm0Y2G85Ws7hmqDlwDjaD7DX4Gma1ZsFZ2CyyucwcOAefO/w2V81Tr6v5cAF7nlrInocvZF5Xb8A31CKuBWoxXIwtIPOEnpjVWgQXYYvIlsAlyotrsVoKl2KLyZbBZZjV8oJemBfZcmYpXIovH35brlaolWoNXKNWc61Sa+FabBVvq+FqbDXuDb3VOq61aj1cj1nJOrgOW4dvhBvVBq71ahPchFnJBrgB26y2qO1wu9rGtVXtgDuwrbxtg9swH7VL7YS+bB+1m+2j9rB9eN3D7FJ+0E/t5fJV/tAf86URAAOw3fQCYSBmfbEX7sX20tsH96kgLn8VDIMxf3r74X4sgF4IDMGsL4JgEBZEL5QJhsFkoUwItJJQFabC1QEYwQ5TkewwPJIJVw7oUFFcESoaRmMRZDEwBrNaUTAKiyKLg3EqlitaxcN4LJosASZgVisWxmKxZIlMPIzHE4ffElWSSlHJMJWdpNLYSXgak6IOwoPKyZWq0mE6lkqWATMwq+WETsxJlgkzlYsrXWXBLCydLBtmY1bLBV2YiyyHyYJZeM7wW47KVXnqEMxn56oCdq4qZOfyWsjkKTd0qyKufFUMi7F8GiWwBCugVwpLMeuLIliEFdE7DA+rMq5iVQ7LsWJ6FbACK6FXCSsx64syWIaV0TvClMNysiNMJbSSI6pKVas6WKdquWpUPazHanirhbVYg2pSjbCZ3aBa2A14C9OkjsKjqpWrWbXBNqyZ7Bg8hlmtVtiKtZJ1wA7VztWmOmEn1kbWBbswq9UO27F2sm6mE3bi3cNv3apH9aqT8KQ6wXVc9cE+7DhvJ+AJrF+dVqfgGXa/Osvux88yp9U5eE4NcJ1Rg3AQO0N2Hp7HrNYAHMAGyIbgkLrANaguwovYINkleAmzWhfgBewC2WXmIryIXx5+u6z+D7aOYj6YGAAA","H4sIAAAAAAACEx2Kz0/ScRzGH76/v4gmiCaIJogmiCi/pG6d2to8tA40LbzUxLbaak6ZIQ5rIFZAB/PArCwWlMvSNl12sVWHLq1fW4e69Zf0fDs8r+d5fd6fEziHvJDBgrBkuiWsCIXqIparWVO+uizULuTEL5mcXJmdkO9mX4qfthJK+WFe+f68ruxt57TpSzPi+OJZMblyRyylJ6WRR7NK+tUNNfk4qk7sXNRuX62JxdIv6Vm+LE5V1uQ3B+/Vm7t5NdX4quQP9rT1ucvS7r1T8pUHSfnF/Ypc2j+pld6ltc9vz6ubHxJ6cqkghTfKyvzTupzamJZOH+4o2cMFNfjxmjb+bVXPrBal9ddT8uTWdSlVayj1zSfK3I8zSuJnUV373VD3/8xohb/zOmCCBDAilwCZlGkC30RSpCnQoJI6W+HSGQ1NZBPMXDospIVmXMykmWamNzMW0rBmtKAVR0gru4XLyrSijWyDjcsKO2mnGRcbaaPZ6O2MnTSsHR3oxFHSwe7gcjCd6CK74ORywEW6aMbFSTppTno34yIN60YPenGMdLN7uNxML/rIPni43PCSXppx8ZAemofez3hJw/oxgEEcJ33sAS4fM4ghcgh+Lh8CZIBmXPykn+anDzMB0rBhBDGKETLEDiLMDtLDzCiiZBQRrhBiZIwW4m2MHKMZvyJkhBbhLc7EyBg9/v8tjn/MsbSp0AIAAA==","H4sIAAAAAAACEx2LsUoDQRRF787svuwm2Ww2a53fsBNLG9MEBL8hXRAiioOMGEgZtrGxs7YUO8FYWqQIiJW/khOLe+6cee8daaylu9HChSS6lXtsbxXau+ShjW5+Ev3n4jpd35/6STj3x1er7DJu/Ev4SL++Jxbfz2y6m3UuNq/2/La1n98nW/+FXEqUSsTzcspghjn+PPSYKVcHFrSpS5t6tKlPG7M+yTWAA5W8ClWwwgr2hnCIddmuYY31uBnBEXa4LmGJldw0pIIVew2pYc2s+Z832gMa386NCAEAAA=="];var vc={station:["#2966ad","M7 6h10v10H7ZM7 12h10M9 16l-2 3m8-3 2 3M10 14h.1m3.9 0h.1"],attractions:["#8552aa","M4 10l8-5 8 5H4Zm2 8h12m-10-6v4m4-4v4m4-4v4"],gardens:["#369168","M12 4l-6 8h3l-4 4h14l-4-4h3ZM12 16v4"],food:["#d46a26","M6 5v6h5V5m-2.5 0v14M17 19V5q-4 3-3 8h3"],shops:["#537b95","M6 9h12l1 9H5Zm4 1V7a2 2 0 0 1 4 0v3"]};function Gu(i){function t(e){if(!Object.hasOwn(vc,e)||i.hasImage(e))return;let[n,s]=vc[e],r=document.createElement("canvas");r.width=r.height=48;let a=r.getContext("2d");a.scale(2,2),a.strokeStyle="white",a.lineWidth=1.7,a.fillStyle=n,a.beginPath(),a.arc(12,12,11,0,2*Math.PI),a.fill(),a.stroke(),a.lineCap=a.lineJoin="round",a.stroke(new Path2D(s)),i.addImage(e,a.getImageData(0,0,48,48),{pixelRatio:2})}i.on("style.load",()=>Object.keys(vc).forEach(t)),i.on("styleimagemissing",({id:e})=>t(e))}var Ho;function Hu(){return Ho||(Ho=import(new URL("vector-552e8a1aca.js",document.baseURI).href).then(async t=>(await t.start(),t)).catch(t=>{throw Ho=null,t})),Ho}function Wu(i,t){let{zh:e,origin:n,select:s,error:r,ready:a}=t,o=(mt,Lt)=>e?Lt:mt,l=!!t.regional,c=0,h,f=0,u=!1,d;function g(){clearTimeout(d)}function _(mt,Lt){g(),!(S||Lt?.detail>1||!(Number.isFinite(mt.lat)&&Number.isFinite(mt.lon))||Math.abs(mt.lat)>85.05||Math.abs(mt.lon)>180)&&(++w,d=setTimeout(()=>{S||V(mt)},320))}function m(mt){for(let Lt of["dblclick","zoomstart","dragstart","touchstart","mousedown"])mt.on(Lt,g)}function p(mt){!l||S||I||(c=mt===1||mt===2?mt:0,h?.())}function y(mt){if(!l||S||I||u||!t.onDetail||!b)return;let Lt=b.getZoom(),kt=f;if(f=Lt,!(mt.originalEvent||mt.userZoom)||Lt<16.1-1e-6||Lt<=kt)return;let{lat:lt,lng:Dt}=b.getCenter().wrap();!Number.isFinite(lt)||!Number.isFinite(Dt)||Math.abs(lt)>85.05||(u=!0,queueMicrotask(()=>{!S&&!I&&t.onDetail({lat:lt,lon:Dt})===!1&&(u=!1)}))}let b,A,S=!1,E=n,x,w=0,O=!1,I=!1,L=null,H=!1,K=matchMedia("(prefers-reduced-motion:reduce)").matches,R=mt=>[mt.lon,mt.lat],B=t.saved||[],U,z,q=[];function k(){for(let mt of q)mt.remove();q=[]}function Z(){if(!U||S)return;k();let mt=[z(E)];for(let Lt of B){let kt=z(Lt);if(mt.some(Dt=>Math.hypot(Dt.x-kt.x,Dt.y-kt.y)<44))continue;mt.push(kt);let lt=document.createElement("button");lt.type="button",lt.className="mj-saved-pin",lt.ariaLabel=lt.title=[Lt.n,Lt.detail].filter(Boolean).join(" \xB7 "),lt.innerHTML='<svg width="32" height="38" viewBox="0 0 32 38" aria-hidden="true"><path fill="#145343" stroke="#fff" stroke-width="2" d="M16 36Q1 24 1 16a15 15 0 0 1 30 0Q31 24 16 36Z"/><path fill="#fff3d2" d="M11 9h10v14l-5-3.5-5 3.5z"/></svg>',lt.onclick=Dt=>{Dt.stopPropagation(),S||V(Lt)},q.push(U(Lt,lt))}}function et(mt){B=mt,Z()}let tt=document.createElement("div");tt.className="mj-drop",tt.setAttribute("aria-hidden","true"),tt.innerHTML='<svg width="39" height="47" viewBox="0 0 39 47"><path fill="#d94e36" stroke="#fff" stroke-width="2.4" d="M19.5 44C13 35 3 25 3 18a16.5 16.5 0 0 1 33 0c0 7-10 17-16.5 26Z"/><circle fill="#fff" cx="19.5" cy="18" r="6"/></svg>';function ut(mt,Lt=!1){if(++w,g(),E=mt,Z(),I){L?.set(mt,Lt);return}A?.setLngLat(R(mt)),Lt&&b&&b.easeTo({center:R(mt),zoom:Math.max(b.getZoom(),15.1),duration:K?0:340})}function V(mt){ut(mt),s(mt)}let at=[],dt;function It(mt){let Lt=mt.layers.find(kt=>kt.id==="water")?.paint["fill-color"];i.style.background=typeof Lt=="string"?Lt:"#6aa9c1"}function ct(){if(!(S||I)){at=[...i.parentElement?.children||[]].filter(mt=>mt!==i&&mt.matches("iframe,canvas")&&mt.style.visibility!=="hidden");for(let mt of at)mt.style.visibility="hidden"}}function Bt(){clearTimeout(dt);for(let mt of at)mt.style.visibility="";at=[]}function de(){!S&&!H&&(H=!0,clearTimeout(x),a(),l&&(dt=setTimeout(ct,K?0:400)))}async function Ot(){if(S||I)return;if(I=!0,H=!1,U=null,k(),g(),clearTimeout(x),Bt(),l){A?.remove(),b?.remove(),b=A=h=null,queueMicrotask(()=>{S||(t.onUnavailable||r)?.()});return}let mt=b?.getCenter(),Lt=b?.getZoom();A?.remove(),b?.remove(),b=A=null;try{let kt=await _x();if(S)return;let lt=ie=>[ie.lat,ie.lon],Dt=document.createElement("div");Dt.className="mj-fallback",i.append(Dt);let Ft=kt.map(Dt,{zoomControl:!1,attributionControl:!1,zoomAnimation:!1}).setView(mt?[mt.lat,mt.lng]:lt(t.center||E),Math.round((Lt||t.zoom||15.5)+1)),Ne=kt.marker(lt(E),{interactive:!1,icon:kt.divIcon({html:tt.innerHTML,className:"mj-drop",iconSize:[39,47],iconAnchor:[19,46]})}).addTo(Ft);z=ie=>Ft.latLngToContainerPoint(lt(ie)),U=(ie,ve)=>(kt.DomEvent.disableClickPropagation(ve),kt.marker(lt(ie),{interactive:!1,keyboard:!1,icon:kt.divIcon({html:ve,className:"mj-saved-wrap",iconSize:[44,44],iconAnchor:[22,42]})}).addTo(Ft)),Ft.on("zoomend",Z),Z(),L={destroy(){clearTimeout(Ft.scrollWheelZoom?._timer),Ft.remove()},set(ie,ve){Ne.setLatLng(lt(ie)),ve&&Ft.setView(lt(ie),Math.max(Ft.getZoom(),16))},zoom:ie=>Ft.setZoom(Ft.getZoom()+ie)};let xe=kt.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19});xe.on("tileload",de),x=setTimeout(()=>{!S&&!H&&r()},8500),xe.addTo(Ft),m(Ft),Ft.on("click",ie=>{let ve=ie.latlng.wrap();_({lat:ve.lat,lon:ve.lng,n:o("Dropped pin","\u5730\u56FE\u6807\u8BB0"),exact:!0},ie.originalEvent)})}catch{S||r()}}async function pe(){try{if(!window.WebGL2RenderingContext||navigator.connection?.saveData)return Ot();let mt=await Hu();if(S||I)return;let Lt=()=>mt.style(e,!1,l?{time:c,lang:t.lang}:void 0),kt=Lt(),lt=c;l&&It(kt);let Dt=l?{pitch:47,maxPitch:61,bearing:Number.isFinite(t.bearing)?t.bearing:0}:{};b=new mt.Map({container:i,style:kt,center:R(t.center||n),zoom:t.zoom??(l?14.3:15.5),minZoom:1,maxZoom:20,pitchWithRotate:l,dragRotate:l,touchPitch:l,...Dt,attributionControl:!1,fadeDuration:140,maxTileCacheSize:65,pixelRatio:Math.min(l?1.65:2,devicePixelRatio),localIdeographFontFamily:"sans-serif",cancelPendingTileRequestsWhileZooming:!0}),Gu(b),m(b),l?(f=b.getZoom(),t.onRegionalMap?.(b),b.on("zoomend",y),b.once("style.load",()=>{S||I||(h=()=>{if(!(lt===c||!b))try{let Ft=Lt();b.setLight(Ft.light),b.setSky(Ft.sky),Ft.layers.forEach((Ne,xe)=>{for(let[ie,ve]of Object.entries(Ne.paint))JSON.stringify(ve)!==JSON.stringify(kt.layers[xe].paint[ie])&&b.setPaintProperty(Ne.id,ie,ve)}),kt=Ft,lt=c,It(Ft)}catch{queueMicrotask(Ot)}},h())})):b.touchZoomRotate.disableRotation(),A=new mt.Marker({element:tt,anchor:"bottom"}).setLngLat(R(E)).addTo(b),l||(z=Ft=>b.project(R(Ft)),U=(Ft,Ne)=>new mt.Marker({element:Ne,anchor:"bottom"}).setLngLat(R(Ft)).addTo(b),b.on("zoomend",Z),Z()),b.on("webglcontextlost",()=>queueMicrotask(Ot)),b.on("error",Ft=>{(l||!H)&&!Ft.tile&&!/glyph|fontstack/i.test(Ft.error?.message||"")&&queueMicrotask(Ot)}),b.on("sourcedata",Ft=>{Ft.sourceId==="world"&&Ft.tile&&Ft.sourceDataType==="content"&&Ft.tile.state==="loaded"&&(O=!0),O&&!I&&de()}),b.on("idle",()=>{S||I||(O||b.queryRenderedFeatures().some(Ft=>Ft.source==="world"))&&de()}),b.on("click",Ft=>{let Ne=Ft.lngLat.wrap(),{x:xe,y:ie}=Ft.point,ve=b.queryRenderedFeatures([[xe-8,ie-8],[xe+8,ie+8]]).filter(N=>N.geometry.type==="Point"&&["poi","place"].includes(N.sourceLayer)),Xe={lat:Ne.lat,lon:Ne.lng,n:o("Dropped pin","\u5730\u56FE\u6807\u8BB0"),exact:!0};for(let N of ve){let Ee=N.properties,ye=l&&t.lang&&Ee["name:"+t.lang.split("-")[0]]||Ee[e?"name:zh":"name:en"]||Ee.name;if(!ye)continue;let[Ae,wt]=N.geometry.coordinates;Xe={n:String(ye).slice(0,112),lat:wt,lon:(Ae+540)%360-180,exact:N.sourceLayer==="poi"};break}_(Xe,Ft.originalEvent)})}catch{Ot()}}return x=setTimeout(Ot,14e3),pe(),{set:ut,setTime:p,setSaved:et,zoom:mt=>I?L?.zoom(mt):b?.zoomTo(b.getZoom()+mt,{duration:K?0:230},{userZoom:l&&mt>0}),locate(){g();let mt=++w,Lt=()=>{S||mt!==w||t.notify(o("Location unavailable. Tap a point on the map.","\u65E0\u6CD5\u5B9A\u4F4D\uFF0C\u8BF7\u76F4\u63A5\u5728\u5730\u56FE\u4E0A\u9009\u70B9\u3002"))};if(!navigator.geolocation){Lt();return}t.notify(o("Finding your location\u2026","\u5B9A\u4F4D\u4E2D\u2026")),navigator.geolocation.getCurrentPosition(kt=>{if(S||mt!==w)return;let lt=kt?.coords;if(!Number.isFinite(lt?.latitude)||Math.abs(lt.latitude)>85.05||!Number.isFinite(lt.longitude)||Math.abs(lt.longitude)>180||!Number.isFinite(lt.accuracy)||lt.accuracy<0||lt.accuracy>500){Lt();return}let Dt={n:o("My location","\u6211\u7684\u4F4D\u7F6E"),lat:lt.latitude,lon:lt.longitude,exact:!1};ut(Dt,!0),s(Dt),t.notify(o("Accuracy \xB1 ","\u7CBE\u5EA6\u7EA6 \xB1 ")+Math.round(lt.accuracy)+" m")},Lt,{timeout:9e3,enableHighAccuracy:!0,maximumAge:15e3})},destroy(){S=!0,Bt(),k(),U=null,h=null,g(),clearTimeout(x),A?.remove(),b?.remove(),L?.destroy(),i.replaceChildren()}}}var Wo;function _x(){if(!Wo){let i=t=>new Promise((e,n)=>{let s=document.createElement(t?"link":"script");t?(s.rel="stylesheet",s.href="vendor/leaflet.css"):s.src="vendor/leaflet.js",s.onload=e,s.onerror=()=>{s.remove(),n(Error("map library"))},document.head.append(s)});Wo=Promise.all([i(!0),i(!1)]).then(()=>window.L).catch(t=>{throw Wo=null,t})}return Wo}var Yu='<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',yx="\xA9 "+Yu,Mx='<a href="https://openfreemap.org/" target="_blank" rel="noopener">OpenFreeMap</a> \xA9 <a href="https://openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> Data from '+Yu,Xu={en:"Map credits",zh:"\u5730\u56FE\u6765\u6E90","zh-Hant":"\u5730\u5716\u4F86\u6E90",ja:"\u5730\u56F3\u306E\u51FA\u5178",ko:"\uC9C0\uB3C4 \uCD9C\uCC98",fr:"Sources de la carte",es:"Fuentes del mapa",de:"Kartenquellen",pt:"Fontes do mapa"};function Sx(i){let t=i.documentElement;try{t=i.defaultView.top.document.documentElement}catch{}return t.dataset.mjVectorCredited?!1:(t.dataset.mjVectorCredited="1",!0)}function qu(i,t,e,n){let s=i.ownerDocument;if(!s.getElementById("mj-credit-style")){let S=s.createElement("style");S.id="mj-credit-style",S.textContent=`
   .map-sources:not([hidden]){display:flex;align-items:flex-start;gap:6px;pointer-events:none;box-sizing:border-box}
   .map-sources[hidden],.map-sources [hidden]{display:none!important}
   .map-sources .source-copy,.map-sources button.source-tap{
    color:#183a43;background:#fffefaef;border-radius:15px;box-shadow:0 1px 6px #193b4029;
    pointer-events:auto;box-sizing:border-box;touch-action:manipulation}
   .map-sources button.source-tap{
    flex:none;display:grid;place-items:center;width:44px;height:44px;min-height:44px;min-width:44px;
    border:0;border-radius:50%;cursor:pointer;padding:0}
   .map-sources button.source-tap svg{display:block;width:22px;height:22px}
   .map-sources .source-copy{
    min-width:0;width:max-content;max-width:100%;padding:7px 10px;text-align:left;
    font:500 12px/1.65 system-ui,sans-serif;white-space:normal;overflow-wrap:anywhere;text-wrap:balance}
   .source-line{
    position:absolute;z-index:751;inset:auto 0 0;display:flex;justify-content:center;pointer-events:none;
    padding:3px max(7px,env(safe-area-inset-right)) calc(2px + env(safe-area-inset-bottom)) max(7px,env(safe-area-inset-left));
    white-space:nowrap;color:white;background:linear-gradient(transparent,#0e242cbb 23%,#0e242cce);
    font:500 11.5px/16px Arial,sans-serif;letter-spacing:0;text-shadow:0 1px 1px #0a202a;
    -webkit-text-size-adjust:none;text-size-adjust:none}
   .source-line>span{display:block;flex:none;width:max-content;white-space:nowrap}
   .source-line a[href]{pointer-events:auto;color:inherit;text-decoration:underline;text-underline-offset:1px}
   .source-line[hidden]{display:none!important}
   .source-line.is-off{opacity:0;visibility:hidden;transition:opacity .2s,visibility 0s .2s}
   .source-line.is-off a{pointer-events:none}
   @media(prefers-reduced-motion:reduce){.source-line.is-off{transition:none}}
   .map-sources a[href]{color:inherit;text-decoration:underline;text-underline-offset:2px}
   .map-sources :is(a,button):focus-visible{outline:3px solid #01675a;outline-offset:2px}
  `,s.head.append(S)}i.classList.add("map-sources");let r=s.createElement("button"),a=s.createElement("div"),o=s.createElement("span");r.type="button",r.className="source-tap",r.title=Xu[e]||Xu.en,r.setAttribute("aria-label",r.title),r.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.3"/><path d="M12 11v5M12 7.8v.2" stroke-width="2.4"/></svg>',t.classList.add("source-copy"),t.id="mj-credit-links",r.setAttribute("aria-controls",t.id),a.className="source-line",a.append(o),i.append(r,t),n.append(a);let l,c=!1,h=!1;function f(){if(a.hidden)return;let S=s.defaultView.getComputedStyle(a),E=a.clientWidth-parseFloat(S.paddingLeft)-parseFloat(S.paddingRight);o.style.transform="scaleX("+Math.min(1,Math.max(0,E)/Math.max(1,o.offsetWidth))+")"}let u=new ResizeObserver(f);u.observe(a);function d(){clearTimeout(l),c||a.classList.add("is-off")}function g(S){d(),t.hidden=!S,c&&(a.hidden=S||i.hidden),r.setAttribute("aria-expanded",String(S))}function _(){g(!1)}function m(S=!1,E=!1){if(!S&&E===!0){if(!i.hidden)return;h=!0,c=!1,i.hidden=!1,g(!1),a.hidden=!0;return}!h&&!i.hidden&&c===S||(h=!1,c=S,i.hidden=!1,g(!1),a.hidden=!c&&!Sx(s),!a.hidden&&(o.innerHTML=c?yx:Mx,a.classList.toggle("source-short",c),a.classList.remove("is-off"),f(),c||(l=setTimeout(()=>{a.contains(s.activeElement)||d()},5e3))))}function p(){i.hidden=!0,_(),a.hidden=!0}function y(S){i.contains(S.target)||a.contains(S.target)||S.type==="keydown"&&!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","+","-","="].includes(S.key)||_()}a.addEventListener("focusout",S=>{a.contains(S.relatedTarget)||d()}),r.onclick=S=>{S.stopPropagation(),g(t.hidden)},i.addEventListener("keydown",S=>{S.key==="Escape"&&!t.hidden&&(S.stopPropagation(),S.preventDefault(),_(),r.focus({preventScroll:!0}))});let b=["pointerdown","wheel","keydown"],A={capture:!0,passive:!0};for(let S of b)n.addEventListener(S,y,A);return p(),{show:m,close:_,hide:p,destroy(){clearTimeout(l),u.disconnect(),a.remove();for(let S of b)n.removeEventListener(S,y,A)}}}var bx={tower:[[148,20,29],[246,10,22],[333,0,21]],paris:[[58,38,38],[114,22,29],[279,9,26],[330,0,20]],sky:[[348,34,44],[445,23,32],[634,0,35]],toronto:[[351,32,43],[441,11,29],[553,0,30]],sapporotower:[[24,14,11],[93,10,13],[144,0,11]],empire:[[381,5,28],[443,0,22]]};function Zu(i,t){let n=new Pe(new Float32Array(2940),3),s=new Pe(new Float32Array(980*4),4),r=new Fe,a={value:0};r.setAttribute("position",n),r.setAttribute("lamp",s);let o=new Ze({uniforms:{night:t,pixels:a},transparent:!0,depthWrite:!1,blending:Gi,vertexShader:`attribute vec4 lamp;uniform float night,pixels;varying vec3 tint;
   void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    float d=max(1.,-eye.z);
    float diameter=lamp.a*pixels/d;
    // Pull by no more than the thickness of a real light fitting.
    eye.z+=min(lamp.a*.037,.7);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(diameter,2.,105.);
    tint=lamp.rgb*night*smoothstep(1.,6.,diameter)*(1.-smoothstep(800.,1800.,d));
   }`,fragmentShader:`varying vec3 tint;void main(){
   vec2 v=2.*gl_PointCoord-1.;
   float r=dot(v,v);
   float glow=.26*exp(-r*5.)+.53*exp(-r*51.)+.78*exp(-r*286.);
   gl_FragColor=vec4(tint*glow,1.);
  }`}),l=new hr(r,o);l.visible=!1,l.frustumCulled=!1,i.add(l);let c=0;function h(f,u,d,g,_,m,p){c!==980&&(n.setXYZ(c,f,u,d),s.setXYZW(c,_,m,p,g),c++,n.needsUpdate=s.needsUpdate=!0)}return{tower(f,u,d,g){for(let[_,m,p]of bx[f]||[]){if(!m){h(u,_,d,p,.99,.14,.055);continue}for(let y=0;y<4;y++){let b=g+Math.PI*y*.5;h(u+Math.sin(b)*m,_,d+Math.cos(b)*m,p,.88,.46,.17)}}},street(f,u,d,g,_){_?h(f,u,d,g,.9,.035,.007):h(f,u,d,g,.86,.55,.28)},draw(f){l.visible=t.value>.02&&c>0,l.visible&&(a.value=f*1.27,r.setDrawRange(0,c))},clear(){c=0,l.visible=!1},dispose(){i.remove(l),o.dispose(),r.dispose()}}}var Ax=5,Ju={sky:{flood:0,lamps:[{on:"core",within:11,from:0,to:497,colour:[.2,.42,.74]},{on:"faces",from:497,colour:[.48,.5,.52]}],pool:[40,[.05,.1,.18]]},osaka:{flood:0,lamps:[{on:"walls",from:13,fade:26,colour:[.4,.44,.48]},{on:"walls",from:0,to:13,fade:16,colour:[.3,.32,.35]}],pool:[46,[.14,.155,.17]]}};function Ku(i,t,e){let n=Ju[i],s=t.length/3,r=new Uint8Array(s*4);for(let o=3;o<s*4;o+=4)r[o]=255;if(!n)return r;let a=Math.round(255*n.flood);for(let o=0;o<s;o+=3){let l=o*3,c=t[l],h=t[l+1],f=t[l+2],u=t[l+3]-c,d=t[l+4]-h,g=t[l+5]-f,_=t[l+6]-c,m=t[l+7]-h,p=t[l+8]-f,y=d*p-g*m,b=g*_-u*p,A=u*m-d*_,S=Math.hypot(y,b,A)||1,E=Math.abs(b)/S,x=Math.min(1,Math.max(0,1.25-1.6*E));for(let w=o;w<o+3;w++){let O=t[w*3],I=t[w*3+1],L=t[w*3+2],H=w*4,K=0,R=0,B=0;for(let U of n.lamps){if(I<U.from-.01||I>(U.to??1e9)+.01)continue;let z=x;if(U.on==="core"){if(e[o/3]!==Ax||Math.hypot(O,L)>U.within)continue}else U.on==="walls"&&(z*=Math.exp(-(I-U.from)/U.fade));K+=U.colour[0]*z,R+=U.colour[1]*z,B+=U.colour[2]*z}r[H]=Math.round(255*Math.min(1,K)),r[H+1]=Math.round(255*Math.min(1,R)),r[H+2]=Math.round(255*Math.min(1,B)),r[H+3]=a}}return r}function ju(i,t){let e=Ju[i]?.pool;if(!e)return null;let[n,[s,r,a]]=e,o=new pr(1,40).rotateX(-Math.PI/2),l=new Ze({transparent:!0,depthWrite:!1,blending:Gi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{night:t},vertexShader:"varying vec2 at;void main(){at=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float night;varying vec2 at;void main(){float k=1.-smoothstep(.34,1.,length(at));gl_FragColor=vec4(vec3(${s.toFixed(3)},${r.toFixed(3)},${a.toFixed(3)})*(k*k*night),1.);}`}),c=new Ve(o,l);return c.scale.setScalar(n),c.renderOrder=1,c.userData.ownsMaterial=!0,c.userData.pool=!0,c.raycast=()=>{},c.visible=!1,c}var Qu=-17.3*Math.PI/180,$u=.83,_c=.51,an={id:"kanazawa",lat:36.565695,lon:136.65958,yaw:Qu,azimuth:$u,elevation:_c};function tf(i){return i.model===an.id?{...i,lat:an.lat,lon:an.lon,pin:i}:i}function yc(i,t,e,n){let s=Math.tan(n*Math.PI/360)/t,r=Math.max(96,i-e.left-e.right)*.87*s,a=Math.max(96,t-e.top-e.bottom)*.82*s,o=$u-Qu,l=Math.sin(o),c=Math.cos(o),h=Math.sin(_c),f=Math.cos(_c),u=130;for(let d of[-17,19])for(let g of[-53,52])for(let _ of[-15,15]){let m=d*l+g*c;u=Math.max(u,m*f+_*h+Math.max(Math.abs(d*c-g*l)/r,Math.abs(_*f-m*h)/a))}return Math.min(1600,u)}var ks={lat:35.64001,lon:139.86219,height:30.7,radius:48,model:"kasai"};function ef(i,t,e,n,s){let r=[],a=[],o=[],l=Math.PI,c=l/4,h=new Yt,f=(R,B,U)=>[Math.sin(R)*B,U,-Math.cos(R)*B];function u(R,B,U,z,q,k=0){h.setHex(q);let Z=h.toArray().map(tt=>Math.round(tt*255)),et=U.every((tt,ut)=>Math.abs(tt-z[ut])<1e-6);for(let tt of et?[R,B,U]:[R,B,U,U,z,R])r.push(...tt),a.push(...Z),o.push(k,0)}function d(R,B,U,z,q=0){let k=new G(...R),Z=new G(...B),et=Z.clone().sub(k).normalize(),tt=et.clone().cross(Math.abs(et.y)>.97?new G(1,0,0):new G(0,1,0)).normalize(),ut=et.clone().cross(tt),V=[tt,ut,tt.clone().negate(),ut.clone().negate()],at=ct=>V.map(Bt=>ct.clone().addScaledVector(Bt,U*.66).toArray()),dt=at(k),It=at(Z);for(let ct=0;ct<4;ct++){let Bt=(ct+1)%4;u(dt[ct],dt[Bt],It[Bt],It[ct],z,q)}}let g=14804968,_=4020321,m=13091253,p=5474200,y=9.7,b=50,A=-.27;for(let R=0;R<96;R++){let B=A+l*R/48,U=B+l/48,z=R<12||R>=84,q=(k,Z,et,tt,ut,V=0)=>u(f(B,k,Z),f(U,k,Z),f(U,et,tt),f(B,et,tt),ut,V);q(49.6,0,49.6,1.3,7564641),q(49.6,1.3,49.6,8.75,3626597,4),q(b,4.2,b,5.1,m),q(49.6,5.1,b,5.1,g),q(b,8.68,b,9.55,m),q(b,9.55,49.75,y,g),q(49.75,y,49.44,y,15459015),q(49.44,y,0,y,z?13880251:3309456,z?3:1),R%2===0&&d(f(B,49.74,.4),f(B,49.74,8.9),.58,m),z&&(d(f(B,49.2,y),f(B,49.2,10.82),.1,g),d(f(B,49.2,10.82),f(U,49.2,10.82),.135,g),R%3===0&&q(48.7,y+.04,49,y+.04,16770476,6))}for(let R of[-1,1]){let B=A+R*c;d(f(B,13,y),f(B,49.5,y),.48,g),d(f(B,14,10),f(B,49.1,10),.14,16764562,6)}function S(R,B,U,z=6){let[q,,k]=f(R,B,0),Z=(et,[tt,ut])=>[q+ut*Math.sin(et*2*l/z),y+tt,k+ut*Math.cos(et*2*l/z)];for(let et=1;et<U.length;et++){let tt=U[et-1],ut=U[et];for(let V=0;V<z;V++)u(Z(V,tt),Z(V+1,tt),Z(V+1,ut),Z(V,ut),ut[2],ut[3])}}for(let R of[-1,1])for(let B of[22,33,44])S(A+R*.69,B,[[0,.16],[.26,.15,_],[.3,.072,m],[2.45,.072,_],[2.52,.18,g],[2.82,.18,16775379,6],[2.89,.23,_],[2.97,0,_]]);for(let[R,B,U,z]of[[-.05,18,1.68,15984059],[0,18.3,1.8,3559784],[.043,18.16,1.21,12799287],[.32,28,1.65,12146745],[.35,28.3,1.7,15787994],[-.26,37,1.73,3305602],[-.284,37.3,1.56,14598502]])S(A+R,B,[[0,.13],[U*.43,.16,2834769],[U*.44,.24,z],[U*.79,.24,z],[U*.83,.12,z],[U*.92,.16,14395267],[U*.97,.15,4337441],[U,0,4337441]]);let E=Math.sqrt(560/(2*Math.SQRT2)),x=13.6,w=30.7,O=R=>A+(R-.5)*c,I=(R,B,U=0)=>f(R,(E-U)*Math.cos(B*l/24),x+(w-x-U)*Math.sin(B*l/24)),L=(R,B,U)=>R.map((z,q)=>z+(B[q]-z)*U);for(let R=0;R<8;R++){let B=O(R),U=O(R+1),z=(q,k,Z,et,tt,ut=0)=>u(f(B,q,k),f(U,q,k),f(U,Z,et),f(B,Z,et),tt,ut);if(z(E+.25,9.63,E+.25,10.22,6518915),z(E-.48,10.22,E-.48,x,p,4),z(E+.2,x-.48,E+.2,x+.05,g,5),z(E-.5,x-.49,E+.2,x-.49,16503700,6),!R){let q=(k,Z)=>L(f(B,E+.04,Z),f(U,E+.04,Z),k);u(q(.24,y),q(.76,y),q(.76,12.48),q(.24,12.48),1980481);for(let k=0;k<=4;k++)d(q(.24+k*.13,y),q(.24+k*.13,12.5),.11,g);d(q(.21,12.59),q(.79,12.59),.22,g,6)}for(let q=0;q<4;q++){let k=Z=>L(f(B,E-.3,Z),f(U,E-.3,Z),q/4);d(k(10.15),k(x),.2,g)}for(let q=0;q<12;q++){let k=I(B,q),Z=I(U,q),et=I(U,q+1),tt=I(B,q+1),ut=q<7?6:q<10?4:2;for(let V=0;V<ut;V++){let at=V/ut,dt=(V+1)/ut;u(L(k,Z,at),L(k,Z,dt),L(tt,et,dt),L(tt,et,at),(q*11+V*13+R*19)%7<2?7777724:4422028,2),V&&d(L(k,Z,at),L(tt,et,at),.09,_,5)}if(d(k,Z,.114,_,5),d(k,tt,.36,g,5),q<10){let V=at=>f(B,(E+.57)*Math.cos(at*l/24),x+(w-x)*Math.sin(at*l/24));d(V(q),V(q+1),.175,g,5),d(V(q),tt,.108,g,5)}}}let H=new sn({vertexColors:!0,side:ke});H.shadowSide=We,H.onBeforeCompile=R=>{s(R),Object.assign(R.uniforms,{dark:t,dusk:e,grain:{value:n}}),R.vertexShader=`varying vec3 pLocal;varying float kind;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pLocal=position;kind=uv.x;`),R.fragmentShader=`varying vec3 pLocal;varying float kind;uniform float dark,dusk;uniform sampler2D grain;
`+R.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 v=normalize(vViewPosition);
  vec3 ray=transformDirectionByInverseViewMatrix(-v,viewMatrix);
  vec3 n=transformDirectionByInverseViewMatrix(normal,viewMatrix);
  vec3 refl=reflect(ray,n);
  float r=length(pLocal.xz);
  float sunlit=clamp(dot(outgoingLight,vec3(.4)),0.,1.);
  if(kind<.5){
    outgoingLight*=.63+.38*smoothstep(.2,4.,pLocal.y);
  }else if(kind<1.5){
    vec2 st=pLocal.xz;
    float ripple=texture2D(grain,st*vec2(.021,.094)).r;
    float swell=texture2D(grain,st*vec2(.006,.015)).r;
    vec3 water=mix(vec3(.021,.185,.225),vec3(.32,.67,.75),refl.y);
    water=mix(water,vec3(.74,.39,.22),dusk*.46);
    water=mix(water,vec3(.011,.062,.098),dark);
    water*=.59+.25*swell+.32*ripple;
    float t=max(0.,-dot(st,refl.xz)/max(.001,dot(refl.xz,refl.xz)));
    vec2 q=st+refl.xz*t;
    float d=length(vec3(q,refl.y*t*.71))+(ripple-.5)*2.7;
    vec3 mirror=mix(vec3(.055,.15,.185),vec3(.15,.43,.56),dark)*(.75+.62*ripple);
    water=mix(mirror,water,smoothstep(12.,16.,d));
    outgoingLight=water*(.68+.32*smoothstep(12.,21.,r))*(.73+.27*sunlit);
    outgoingLight+=.16*smoothstep(.85,.99,ripple)*(1.-dark);
  }else if(kind<2.5){
    float sky=smoothstep(-.28,.77,refl.y);
    vec3 tint=mix(vec3(.017,.080,.112),vec3(.27,.59,.81),sky);
    tint=mix(tint,vec3(.77,.40,.26),dusk*.62);
    float fresnel=pow(max(0.,1.-abs(dot(n,ray))),2.);
    tint+=vec3(.43,.52,.63)*fresnel+diffuseColor.rgb*.32;
    tint+=.34*pow(max(0.,dot(refl,normalize(vec3(.37,.64,.65)))),32.);
    outgoingLight=mix(tint,vec3(.066,.28,.47)+diffuseColor.rgb*.57+fresnel*.22,dark);
  }else if(kind<3.5){
    vec2 cell=pLocal.xz*.63;
    vec2 seam=abs(fract(cell)-.5);
    float line=1.-smoothstep(.1,.33,length(fwidth(cell)));
    outgoingLight*=.91+.08*texture2D(grain,(floor(cell)+.5)/128.).r;
    outgoingLight*=1.-.11*line*smoothstep(.428,.5,max(seam.x,seam.y));
    outgoingLight+=vec3(.27,.18,.10)*dark*(1.-smoothstep(13.,31.,r));
  }else if(kind<4.5){
    float a=atan(pLocal.z,pLocal.x)*15.279;
    float pane=floor(a);
    float light=texture2D(grain,(vec2(pane,floor(pLocal.y*.25))+.5)/128.).r;
    outgoingLight=mix(vec3(.028,.082,.104),vec3(.137,.265,.31),light);
    outgoingLight=mix(outgoingLight,mix(vec3(.012,.032,.058),vec3(.43,.213,.078),smoothstep(.44,.8,light)),dark);
    outgoingLight*=.5+.5*smoothstep(.01,.085,fract(a*2.));
  }else if(kind<5.5){
    outgoingLight+=dark*diffuseColor.rgb*vec3(.69,.86,1.);
  }else outgoingLight+=vec3(.92,.55,.21)*dark;
  #include <opaque_fragment>`)};let K=i(new Float32Array(r),new Uint8Array(a),new Float32Array(o),null,H);return K.userData.ownsMaterial=!0,K.userData.roundStand=!0,K}function Mc(i,t,e,n){let s=new Dn,r=[],a=t;if(!a?.geometry?.attributes.position)return()=>{};let o=a.geometry,l=o.attributes.position;o.computeBoundingBox();let c=o.boundingBox,h=c.getSize(new G),f=h.y,u=!a.userData.roundStand&&Math.max(h.x,h.z)>f*2.4,d=Number.isFinite(e)?e:f*2.52,g=0;for(let tt=0;tt<l.count;tt++)l.getY(tt)>c.min.y+f*.115||(g=Math.max(g,Math.hypot(l.getX(tt),l.getZ(tt))));let _=Math.max(g*1.13,Math.min(d*.123,f*.699),f*.251),m=u?Math.max(h.x*.99,_*.3):_,p=_,y=Math.min(m,p);s.position.copy(a.position),s.rotation.y=a.rotation.y,s.scale.set(m,y,p);for(let tt of n)tt.visible&&(r.push(tt),tt.visible=!1);let b=i.fog,A=b?.density;A!=null&&(b.density=13e-5);let S=new Ve(new qn(2,2),new Ze({depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 p; void main(){ p=uv;gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`
   varying vec2 p;
   void main(){
    vec2 delta=(p-vec2(.52,.537))*vec2(.82,1.);
    vec3 paper=mix(vec3(.12,.205,.216),vec3(.39,.53,.542),smoothstep(.06,.92,p.y));
    paper=mix(paper,vec3(.974,.741,.483),.838*exp(-dot(delta,delta)*6.8));
    paper+=vec3(.152,.139,.096)*smoothstep(.1,.93,p.x)*smoothstep(.2,1.,p.y);
    paper+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)*.013;
    gl_FragColor=vec4(paper,1.);
    #include <colorspace_fragment>
   }`}));S.frustumCulled=!1,S.renderOrder=-1e3,s.add(S);let E=new Ve(new qn(4.6,4.6),new Ze({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p; void main(){ p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
   varying vec2 p;
   void main(){
    vec2 v=(p-.5)*4.6;
    float a=.58*(1.-smoothstep(.79,1.16,length(v)))+.46*exp(-1.37*dot(v-.095,v-.095));
    gl_FragColor=vec4(.012,.021,.026,a);
    #include <colorspace_fragment>
   }`}));E.rotation.x=-Math.PI/2,E.position.y=-.222,s.add(E);let x=13931844,w=16767879,O=1193020,I=1922656,L=[],H=[],K=new Yt,R=(tt,ut,V)=>[V*Math.sin(tt),ut,V*Math.cos(tt)];function B(tt,ut,V,at){L.push(...tt,...ut,...V),K.set(at);for(let dt=0;dt<3;dt++)H.push(K.r,K.g,K.b)}function U(tt,ut,V,at,dt){B(tt,ut,V,dt),B(tt,V,at,dt)}let z=[[.868,-.219],[.91,-.199,O],[.922,-.173,x],[.978,-.162,O],[1,-.14,I],[1,-.055,O],[.998,-.044,w],[1.01,-.031,x],[1.01,-.018,16368747],[.99,-.005,w],[.979,-.005,O],[.972,-.001,11892787],[.902,-.001,2249304],[.891,-.001,w],[.867,-.001,I],[.85,-.001,x],[.705,-.001,3630439],[.46,-.001,3168091]],q=144;for(let tt=0;tt<q;tt++){let ut=tt*Math.PI*2/q,V=(tt+1)*Math.PI*2/q;for(let at=1;at<z.length;at++){let[dt,It]=z[at-1],[ct,Bt,de]=z[at];U(R(ut,It,dt),R(V,It,dt),R(V,Bt,ct),R(ut,Bt,ct),at===5&&tt%2===0?I:de)}if(B(R(ut,-.001,.46),R(V,-.001,.46),[0,-.001,0],2509648),B(R(V,-.219,.868),R(ut,-.219,.868),[0,-.219,0],O),tt%2===0){let at=tt%6===0?.906:.93;U(R(ut-.006,.001,at),R(ut+.006,.001,at),R(ut+.006,.001,.957),R(ut-.006,.001,.957),tt%6===0?w:x)}}let k=new Fe;k.setAttribute("position",new Le(L,3)),k.setAttribute("color",new Le(H,3)),k.computeVertexNormals();let Z=new Ve(k,new Bi({vertexColors:!0,shininess:31,specular:3286552,side:ke}));Z.receiveShadow=!0,s.add(Z);let et=new zi(16768432,1.62);return et.position.set(1.22,1.16,-1.81),s.add(et,et.target),i.add(s),()=>{if(s.parent){i.remove(s);for(let tt of r)tt.visible=!0;A!=null&&i.fog===b&&b.density===13e-5&&(b.density=A);for(let tt of[Z,E,S])tt.geometry.dispose(),tt.material.dispose();et.dispose()}}}var nf="YgHBApkArvdSA5kATvhUA9kATvjEAtkArvdYAywBTvjHAiwBrvdwA6ADTvjfAkIDrvdqA5kAf/lsA9kAf/lwAywBf/mIA7oDf/lqA5kAgfxqA5kAfwNsA9kAfwNsA9kAgfxwAywBfwNwAywBgfyIA60DfwOIA7gDgfxmA5kAgQYkA5kAngcnA9kAngdpA9kAgQYrAywBngdtAywBgQZCAw0DngeEA2wDgQacApkAUgifAtkAUgikAiwBUgi6AtgCUgiPApkAf/mPAn4BmPmPAjYC3PmPApkCZPqPAsACAPuPApkCnPuPAjYCJPyPAn4BaPyPApkAgfyVA34BmPmVAzYC3PmVA5kCZPqVA8ACAPuVA5kCnPuVAzYCJPyVA34BaPyIA7oDmPmIA7oD3PmIA7kDZPqIA7kDAPuIA7gDnPuIA7gDJPyIA7gDaPyzAogCAPt4A4gCAPt4A10CovuzAl0CovuAAxsCAPuAA/4BbPuQA0QBAPt4A+YBGfyzAuYBGfyAA7ABuvuEA+sBYPuEA6QBp/t4A0QBRPyzAkQBRPyAA0QB1/t4A6IAGfyzAqIAGfyAA9kAuvuEA0QBwfuEA+QAp/t4AysAovuzAisAovuAA4oAbPt4AwAAAPuzAgAAAPuAA20AAPuEA50AYPuEA4MAAPt4AysAXvqzAisAXvqAA4oAlPp4A6IA5/mzAqIA5/mAA9gARvqEA50AoPqEA+MAWfp4A0QBvPmzAkQBvPmAA0QBKfp4A+YB5/mzAuYB5/mAA7ABRvqEA0QBP/qEA6QBWfp4A10CXvqzAl0CXvqAA/4BlPqEA+sBoPqEAwUCAPu0AgYAg/p8AwYAovp8AwYAXvu0AgYAffuPApkAfwOPAn4BmAOPAjYC3AOPApkCZASPAsACAAWPApkCnAWPAjYCJAaPAn4BaAaPApkAgQaVA34BmAOVAzYC3AOVA5kCZASVA8ACAAWVA5kCnAWVAzYCJAaVA34BaAaIA6sDmAOIA6YD3AOIA5sDZASIA48DAAWIA4IDnAWIA3cDJAaIA3IDaAazAogCAAV4A4gCAAV4A10CogWzAl0CogWAAxsCAAWAA/4BbAWQA0QBAAV4A+YBGQazAuYBGQaAA7ABugWEA+sBYAWEA6QBpwV4A0QBRAazAkQBRAaAA0QB1wV4A6IAGQazAqIAGQaAA9kAugWEA0QBwQWEA+QApwV4AysAogWzAisAogWAA4oAbAV4AwAAAAWzAgAAAAWAA20AAAWEA50AYAWEA4MAAAV4AysAXgSzAisAXgSAA4oAlAR4A6IA5wOzAqIA5wOAA9gARgSEA50AoASEA+MAWQR4A0QBvAOzAkQBvAOAA0QBKQR4A+YB5wOzAuYB5wOAA7ABRgSEA0QBPwSEA6QBWQR4A10CXgSzAl0CXgSAA/4BlASEA+sBoASEAwUCAAW0AgYAgwR8AwYAogR8AwYAXgW0AgYAfQWWAnADrvcnA84DTvg/A+gDcPmIA7oDcPk/A+EDOQOIA7MDOQM/A58DcgaIA3EDcgb5AjsDngdxAgYDUggAAIcDrvcAAOUDTvgAAP8DcPkAAPgDOQMAALYDcgYAAFIDngcAAB0DUgg/A+cDqfoxAwgEufoxAwkEivmSAm4FYvuTAm0Fofp+ApsFd/t/ApoFxPo/A+cDAfsxAwgEDfuSAm4FmPt+ApsFqvs/A+QDff4wAwUEbf6QAnAFvv17Ap0FqP0/A+QD8v4wAwUE3/6PAnAFB/57Ap0F7P0/A+EDvgIwAwMEiwKNAnIFXgB4AqAFGQAwAwMEAgOMAnIFqgB4AqAFXwD7AuoDcPlLApsFxPoAAKwFxPr7AuMDOQNEAqEFXwAAALIFXwAWAs8F6PoIAtQFUwAAANwF6PoAAOAFUwAAAJkArvcAANkArvcAACwBrvcAAEIDrvcAAM8BpvcTAc8BpvcpAV8CpvcAAF8CpvcAAPUBofe7APUBofe7AEQCofcAAEQCofd2AaoCofe1AqoCofe/Ah0Dofd2AR0DoffzAd8CnvejAt8CnveUAv8CnvfzAf8CnvftAqoCofftAh0DofeCA9sCYviCAzYDYvgAAKUCpfd1AaUCpfd1AbsCpfcAALsCpfcAABoBoffyARoBofc5AlwBofcAAFwBofcAABQBn/cgAhQBn/cCAiUBn/cAACUBn/cAAGQCpfdsAGQCpfdnAHgCpfcAAHgCpfcAALYFQvp3AqAFX/p2AqoFxPoAALsFxPoAAJAFQvp3AoIFX/oAAJYFPvrPAJAFRvrPAKMFRvoAAKoFPvp2AowFxPoAAJYFxPreAeAApfdnAuAApfdjAhABpffeARABpfcAAJkAUggAANkAUggAACwBUggAANgCUggAAOAAWwhCAuAAWwjeAeoBWwgAAOoBWwgAAO8AXwgoAu8AXwgdAgcBXwgAAAcBXwgAADECXAjTATECXAggAooCXAgAAIoCXAgAAGoCYAjFAWoCYAjdAX8CYAgAAH8CYAgAAEcBYwjDAEcBYwjDAJkBYwgAAJkBYwhOAYUCYQizApACYQiqAvECYQjEAeYCYQhWA8kCmQdPAw0DmQePA28D/PyPA4YD/PyPA4YDjP2PA28DjP2PA28D2QCPA4YD2QCPA4YDaQGPA28DaQF0AyYB/f50AyYBDP+OA7UDDP+OA7UD/f51Ay0Bnvx8A1wBlPx8A1wBYgN1Ay0BWAMCAxAE3QEIA4oE1wEGBIcE5wEUBBwE6wHAA04EgQIAAAUA0Ph8AgUAcPnGAgUAavrGAgUAfQV1AgUARQYAAAUAHAcAAKoArvexAqoArvexAqoAUggAAKoAUggGAwIBBgMBAAEFBAIBBQIDAAcGBAAHBAUGAgkIBgIIAQEECgkBBAkCAAYLCgAGCgQGDw4NBg8NDAEREA4BEQ4PABMSEAATEBEGFxYVBhcVFAEZGBYBGRYXABsaGAAbGBkGFh0cBhYcFQEYHh0BGB0WABofHgAaHhgGKCAhBiEiIwYjJCUGJSYnBicoIQYhIyUGISUnBggpIQYIISAGKSoiBikiIQYqKyMGKiMiBissJAYrJCMGLC0lBiwlJAYtLiYGLSYlBi4vJwYuJyYGLwwoBi8oJwAICzAACDApACkwMQApMSoAKjEyACoyKwArMjMAKzMsACwzNAAsNC0ALTQ1AC01LgAuNTYALjYvAC82EwAvEwwEOjk4BDo4NwQ5PDsEOTs4BTs8PQQ/PjkEPzk6BD5APAQ+PDkFQEJBBUBBPAtBQj0EREM+BEQ+PwRDRUAEQ0A+BUBFPQRHRkMER0NEBEZIRQRGRUMFSEpJBUhJRQtJSj0ETEtGBExGRwRLTUgES0hGBUhNPQRPTksET0tMBE5QTQROTUsFUFJRBVBRTQtRUj0EVFNOBFROTwRTVVAEU1BOBVBVPQRXVlMEV1NUBFZYVQRWVVMFWFpZBVhZVQtZWj0EXFtWBFxWVwRbXVgEW1hWBVhdPQRfXlsEX1tcBF5gXQReXVsFYGJhBWBhXQthYj0EZGNeBGReXwRjZWAEY2BeBWBlPQQ3OGMEN2NkBDg7ZQQ4ZWMFO2dmBTtmZQtmZz0Ea2ppBGtpaAZ0bG0GbW5vBm9wcQZxcnMGc3RtBm1vcQZtcXMGDXVtBg1tbAZ1dm4GdW5tBnZ3bwZ2b24Gd3hwBndwbwZ4eXEGeHFwBnl6cgZ5cnEGentzBnpzcgZ7FHQGe3RzAA0SfAANfHUAdXx9AHV9dgB2fX4Adn53AHd+fwB3f3gAeH+AAHiAeQB5gIEAeYF6AHqBggB6gnsAe4IbAHsbFASGhYQEhoSDBIWIhwSFh4QFh4iJBIuKhQSLhYYEioyIBIqIhQWMjo0FjI2IC42OiQSQj4oEkIqLBI+RjASPjIoFjJGJBJOSjwSTj5AEkpSRBJKRjwWUlpUFlJWRC5WWiQSYl5IEmJKTBJeZlASXlJIFlJmJBJualwSbl5gEmpyZBJqZlwWcnp0FnJ2ZC52eiQSgn5oEoJqbBJ+hnASfnJoFnKGJBKOinwSjn6AEoqShBKKhnwWkpqUFpKWhC6WmiQSop6IEqKKjBKeppASnpKIFpKmJBKuqpwSrp6gEqqypBKqppwWsrq0FrK2pC62uiQSwr6oEsKqrBK+xrASvrKoFrLGJBIOErwSDr7AEhIexBISxrwWHs7IFh7KxC7KziQS3trUEt7W0Age4uQIHuQYCBrm6Aga6uwK7urwCu7y9Ar28vgK9vr8Cv77AAr/AGgIawMECGsEfALjCwwC4w7kAucPEALnEugC8xcYAvMa+AL7GxwC+x8AAwMfIAMDIwQvLyskLy8m6AM3MygDNyssAz87MAM/MzQvK0dALytDJBszS0QbM0coAztPSAM7SzAvR1dQL0dTQA9LW1QPS1dEA09fWANPW0gvV2dgL1djUBtba2QbW2dUA19vaANfa1gvZ3dwL2dzYA9re3QPa3dkA29/eANve2gvd4LwL3bzcAN7h4ADe4N0A3+LhAN/h3gPl5OMD5ePEAOTPugDkuuMDxebnA8Xn6ADmvOIA5uLnAM/p6gDP6uIA6evsAOns6gDP5esAz+vpAOrs6ADq6OIG7gMABu4A7QHvBQMB7wPuAPAHBQDwBe8AwrgHAMIH8Ab08/IG9PLxCfj39gn49vUI/Pv6CPz6+RoA//4aAP79aPsCASj7Afp4AgQDeAIDAXsIBwZ7CAYFdgwLCnYMCgl1EA8OdRAODXUUExJ1FBIRcBgXFnAYFhVxFRYacRUaGXgeHRx4HhwbdhkaH3YZHyB6JCMieiQiIRYlHB1WJR0mESYdHlEmHicQJx4fUCcfKBAoH8EQKMHIdikqK3YpKyx7LS4vey0vMHYxMjN2MTM0dTU2N3U1Nzh5OTo7eTk7PHc9Pj93PT9Adz5BQnc+Qj91Q0RFdUNFRnVHSEl1R0lKe05NTHtOTEt7T1BRe09RUntTVFV7U1VWdFdUU3BXVVRwV1ZVdFdTVnRYXVx0XFtadFpZWHRcWlh2Xl9gdl5gYQ==";var Sc=new WeakMap,sf=20;function wx(){let i=Uint8Array.from(atob(nf),h=>h.charCodeAt(0)),t=new DataView(i.buffer),e=2+t.getUint16(0,!0)*6,n=(i.length-e)*1.5,s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Uint8Array(n),o=[16777215,9935004,16777215,2307140,1974822,12700630,593169,14085631,15146006,14342092,9441813,3488320].map(h=>new Yt(h)),l=0;for(let h=e;h<i.length;h+=4){let f=i[h],u=f&15;for(let d=0;d<=1;d++)for(let g=0;g<3;g++){let _=d?2-g:g,m=2+(i[h+_+1]+(f>>4+_&1)*256)*6;s[l*3]=t.getInt16(m,!0)*(d?-.001:.001),s[l*3+1]=t.getInt16(m+2,!0)*.001,s[l*3+2]=t.getInt16(m+4,!0)*.001,o[u].toArray(r,l*3),a[l++]=u}}let c=new Fe;return c.setAttribute("position",new Pe(s,3)),c.setAttribute("color",new Pe(r,3)),c.setAttribute("finish",new Pe(a,1)),c.computeVertexNormals(),c}function Tx(i,t){let e=new Bi({vertexColors:!0,specular:5857386,shininess:47});return e.onBeforeCompile=n=>{t?.(n),n.uniforms.coveNight=i||{value:0},n.vertexShader=`attribute float finish; varying vec2 surface;
`+n.vertexShader.replace("#include <color_vertex>",`
   surface=vec2(finish,position.y);
   vColor=vec4(color,1.);
   if(finish<2.5) vColor.rgb*=instanceColor.rgb;
  `),n.fragmentShader=`varying vec2 surface;uniform float coveNight;
`+n.fragmentShader.replace("#include <specularmap_fragment>",`#include <specularmap_fragment>
if(surface.x>3.5&&abs(surface.x-5.)>.5)specularStrength*=.05;`).replace("#include <opaque_fragment>",`
    float trim=surface.x;
    float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    if(abs(trim-3.)<.5){
     vec3 reflected=reflect(-normalize(vViewPosition),normal);
     float up=(vec4(reflected,0.)*viewMatrix).y;
     vec3 sky=mix(vec3(.016,.028,.046),vec3(.24,.39,.56),smoothstep(-.08,.84,up));
     outgoingLight+=sky*(.32+.31*edge+.21*smoothstep(.92,1.51,surface.y))*(1.-.89*coveNight);
    }else if(trim<2.5){
     outgoingLight*=.62+.4*smoothstep(.21,.91,surface.y);
     outgoingLight+=vec3(.022,.032,.047)*(.14+edge)*(1.-.8*coveNight);
     if(trim>1.5)outgoingLight*=1.18;
    }
    if(trim==4.&&surface.y<.008)outgoingLight+=vec3(.012,.015,.019)*(1.-.75*coveNight);
    if(abs(trim-7.)<.5)outgoingLight+=vec3(1.5,1.37,1.1)*(.23+coveNight);
    if(abs(trim-8.)<.5)outgoingLight+=vec3(1.04,.017,.004)*(.19+coveNight);
    #include <opaque_fragment>`)},e}function rf(i,t,e,n,s,r,a,o){let l=Sc.get(i);if(!l){let f=new vn(wx(),Tx(t,e),sf);f.count=0,f.castShadow=f.receiveShadow=!0,f.userData.ownsMaterial=!0,l={m:f,matrix:new _e,paint:new Yt},Sc.set(i,l),i.add(f),f.addEventListener("dispose",()=>{Sc.delete(i),f.geometry.dispose()})}let{m:c,matrix:h}=l;return c.count>=sf?!1:(c.setMatrixAt(c.count,h.makeRotationY(a).setPosition(n,s,r)),c.setColorAt(c.count++,l.paint.setHex(o)),c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0,c.boundingSphere=null,!0)}var Ex=[15986918,12140595,2372673,11516865,15911497,2311768,10988976,15264235];function af(i,t,e,n,s,r,a){for(let o=0;o<t.length;o+=4){let l=t[o],c=t[o+1],h=t[o+2],f=t[o+3],u=Math.sin(f),d=Math.cos(f),g=Math.floor(Math.abs(l*.51+h*.43)),_=(b,A,S,E,x,w,O)=>i.push([l+d*b+u*S,c+A,h-u*b+d*S,E,x,w,f,O]),m=Ex[g%8],p=g%6===1,y=s&&l*l+h*h<=156**2&&rf(s,r,a,l,c,h,f,m);if(!y){if(_(0,.59,0,1.81,.83,4.34,m),_(0,1.24,p?-.3:-.17,1.65,p?.72:.55,p?3.44:2.59,2438985),l*l+h*h>168**2)continue;_(0,p?1.65:1.55,p?-.3:-.17,1.59,.1,p?3.37:2.34,m),_(0,.2,0,1.91,.36,3.34,2238260)}if(y){if(n)for(let b of[-1,1])n(l+u*2.18+d*.53*b,c+.7,h+d*2.18-u*.53*b,2.03,!1),n(l-u*2.18+d*.53*b,c+.74,h-d*2.18-u*.53*b,1.61,!0);continue}n&&(n(l+u*2.21,c+.75,h+d*2.21,5.1,!1),n(l-u*2.21,c+.74,h-d*2.21,3.5,!0));for(let b of[-1,1])_(.54*b,.73,2.18,.48,.19,.08,16774086),_(.64*b,.73,-2.18,.33,.17,.08,13973023)}for(let o=0;o<e.length;o+=5){let l=e[o],c=e[o+1],h=e[o+2],f=e[o+3],u=e[o+4];for(let d of[-1,1]){let g=(_,m,p,y,b,A)=>i.push([l+Math.cos(f)*(u-_)*d,c+m,h-Math.sin(f)*(u-_)*d,p,y,b,f,A]);g(0,2.83,.13,5.93,.13,4740193),g(.61,5.81,1.36,.12,.15,5528415),g(1.23,5.72,.69,.19,.35,16768147),n?.(l+Math.cos(f)*(u-1.23)*d,c+5.76,h-Math.sin(f)*(u-1.23)*d,8,!1),l*l+h*h<125**2&&g(0,.37,.31,1,.31,3031109)}}}var of={type:"change"},Ac={type:"start"},cf={type:"end"},Xo=new Mi,lf=new ln,Cx=Math.cos(70*Yi.DEG2RAD),je=new G,dn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bc=1e-6,Yo=class extends Mr{constructor(t,e=null){super(t,e),this.state=be.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ei.ROTATE,MIDDLE:Ei.DOLLY,RIGHT:Ei.PAN},this.touches={ONE:Un.ROTATE,TWO:Un.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new hn,this._lastTargetPosition=new G,this._quat=new hn().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Is,this._sphericalDelta=new Is,this._scale=1,this._panOffset=new G,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new G,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Px.bind(this),this._onPointerDown=Rx.bind(this),this._onPointerUp=Ix.bind(this),this._onContextMenu=Bx.bind(this),this._onMouseWheel=Nx.bind(this),this._onKeyDown=Ux.bind(this),this._onTouchStart=Fx.bind(this),this._onTouchMove=Ox.bind(this),this._onMouseDown=Lx.bind(this),this._onMouseMove=Dx.bind(this),this._interceptControlDown=zx.bind(this),this._interceptControlUp=kx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=be.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(of),this.update(),this.state=be.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=dn:n>Math.PI&&(n-=dn),s<-Math.PI?s+=dn:s>Math.PI&&(s-=dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=je.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new G(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Xo.origin.copy(this.object.position),Xo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xo.direction))<Cx?this.object.lookAt(this.target):(lf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xo.intersectPlane(lf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bc||this._lastTargetPosition.distanceToSquared(this.target)>bc?(this.dispatchEvent(of),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;je.copy(s).sub(this.target);let r=je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Rx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Px(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ix(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cf),this.state=be.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Lx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ei.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=be.DOLLY;break;case Ei.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}break;case Ei.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Ac)}function Dx(i){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Nx(i){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cf))}function Ux(i){this.enabled!==!1&&this._handleKeyDown(i)}function Fx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Un.ROTATE:if(this.enableRotate===!1){this.state=be.NONE;break}this._handleTouchStartRotate(i),this.state=be.TOUCH_ROTATE;break;case Un.PAN:if(this.enablePan===!1){this.state=be.NONE;break}this._handleTouchStartPan(i),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case Un.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=be.TOUCH_DOLLY_PAN;break;case Un.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Ac)}function Ox(i){switch(this._trackPointer(i),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=be.NONE}}function Bx(i){this.enabled!==!1&&i.preventDefault()}function zx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var hf=["fa4618","fffae9","253c50","ffb957","76736b","cbcac2","276e66","784b32","c39765","b13723","53819b","d6ad56","e2d5b9","518e88","486473","3b4148","387887","a8684d","e2edf0","c74748"];function uf(i,t,e,n,s,r=420){let{signal:a}=s,o=[...e],l=Object.create(null),c=Promise.all(i.map(async u=>{l[u.model]="loading";try{if(await t(u,a)){o.push(u),l[u.model]="drawn";return}}catch{}l[u.model]=a.aborted?"cancelled":"failed"})),h;function f(){return new Promise(u=>{let d=setTimeout(()=>s.abort(),r);function g(){clearTimeout(d),a.removeEventListener("abort",g),u(o.map(_=>[...n(_),_.radius,_.model]))}a.aborted?g():(a.addEventListener("abort",g,{once:!0}),c.then(()=>{a.aborted||g()}))})}return{status:l,mask:()=>h??(h=f())}}var wc;function Vx(i){wc??(wc=Uint32Array.from({length:256},(e,n)=>{for(let s=0;s<8;s++)n=n&1?n>>>1^3988292384:n>>>1;return n}));let t=4294967295;for(let e=0;e<i.length;e++)t=t>>>8^wc[(t^i[e])&255];return~t>>>0}function ff(i,t){if(i.length<18||i.length>1048576)throw Error("model");let e=new DataView(i.buffer,i.byteOffset+i.length-8,8),n=e.getUint32(4,!0);if(n<33||n>2097152)throw Error("model");let s=Go(i,{out:new Uint8Array(n)});if(Vx(s)!==e.getUint32(0,!0))throw Error("model");let r=new DataView(s.buffer,s.byteOffset,s.byteLength),a=r.getUint32(0,!0),o=r.getUint32(4,!0);if(s.length!==n||a<3||a>65535||!o||o>1e5||8+a*6+o*7!==n)throw Error("model");for(let l=8+a*6;l<n;l+=7)if(r.getUint8(l+6)>=t||r.getUint16(l,!0)>=a||r.getUint16(l+2,!0)>=a||r.getUint16(l+4,!0)>=a)throw Error("model");return{nv:a,nt:o,d:r}}var Vs={tokyo:["\u4E1C\u4EAC",35.65858,139.74543,"Tokyo Tower","\u4E1C\u4EAC\u5854","tower",333,55],sky:["\u4E1C\u4EAC",35.7101,139.8107,"Tokyo Skytree","\u4E1C\u4EAC\u6674\u7A7A\u5854","sky",634,36],osaka:["\u5927\u962A",34.6873,135.5262,"Osaka Castle","\u5927\u962A\u57CE","osaka",58,30],kyoto:["\u4EAC\u90FD",34.97988,135.74872,"T\u014D-ji Pagoda","\u4E1C\u5BFA\u4E94\u91CD\u5854","kyoto",48,13],nara:["\u5948\u826F",34.68257,135.83248,"K\u014Dfuku-ji","\u5174\u798F\u5BFA","nara",51,13],kanazawa:["\u91D1\u6CFD",36.56545,136.65977,"Kanazawa Castle","\u91D1\u6CFD\u57CE","kanazawa",29.05,0],fujikawaguchiko:["\u5BCC\u58EB\u6CB3\u53E3\u6E56",35.4982,138.7687,"Kawaguchiko Station","\u6CB3\u53E3\u6E56\u7AD9"],fukuoka:["\u798F\u5188",33.5902,130.4207,"Hakata Station","\u535A\u591A\u7AD9"],sapporo:["\u672D\u5E4C",43.061115,141.356449,"Sapporo TV Tower","\u672D\u5E4C\u7535\u89C6\u5854","sapporotower",144,18],sendai:["\u4ED9\u53F0",38.2601,140.8822,"Sendai Station","\u4ED9\u53F0\u7AD9"],hakodate:["\u51FD\u9986",41.7736,140.7263,"Hakodate Station","\u51FD\u9986\u7AD9","hakodate",19,12],nagoya:["\u540D\u53E4\u5C4B",35.1709,136.8815,"Nagoya Station","\u540D\u53E4\u5C4B\u7AD9","nagoya",245,27],hiroshima:["\u5E7F\u5C9B",34.3955,132.4536,"Peace Memorial Park","\u548C\u5E73\u7EAA\u5FF5\u516C\u56ED","hiroshima",25,13],kagoshima:["\u9E7F\u513F\u5C9B",31.584,130.541,"Kagoshima-Ch\u016B\u014D","\u9E7F\u513F\u5C9B\u4E2D\u592E\u7AD9","kagoshima",91,20],naha:["\u90A3\u9738",26.21381,127.6806,"Kokusai Dori","\u56FD\u9645\u901A","naha",2.55,0],ishigaki:["\u77F3\u57A3",24.3373,124.1557,"Ishigaki Port","\u77F3\u57A3\u6E2F","ishigaki",9,17],paris:["\u5DF4\u9ECE",48.85826,2.29449,"Eiffel Tower","\u57C3\u83F2\u5C14\u94C1\u5854","paris",330,61],toronto:["\u591A\u4F26\u591A",43.64257,-79.3871,"CN Tower","\u52A0\u62FF\u5927\u56FD\u5BB6\u7535\u89C6\u5854","toronto",553,29],sensoji:["\u4E1C\u4EAC",35.71477,139.79667,"Sens\u014D-ji","\u6D45\u8349\u5BFA","sensoji",30,32],shibuya:["\u4E1C\u4EAC",35.6585,139.7022,"Shibuya Sky","\u6DA9\u8C37\u5929\u7A7A","shibuya",230,49],station:["\u4E1C\u4EAC",35.68105,139.76663,"Tokyo Station","\u4E1C\u4EAC\u7AD9","station",35,29],empire:["\u7EBD\u7EA6",40.74844,-73.98566,"Empire State Building","\u5E1D\u56FD\u5927\u53A6","empire",443.2,38]};function df(i){let t=String(i||document.documentElement.lang||"en").replaceAll("_","-").toLowerCase();if(/^zh-(hant|tw|hk|mo)(-|$)/.test(t))return"zh-Hant";let e=t.split("-")[0];return["zh","ja","ko","fr","es","de","pt"].includes(e)?e:"en"}function pf(i,t){let e=["zh-Hant","ja","ko","fr","es","de","pt"].indexOf(i);return(n,s)=>i==="zh"?s:t[n]?.[e]??n}var Hs=i=>document.querySelector(i),Qn=new URLSearchParams(location.search),Ki=Qn.get("city"),Hx=Vs[Ki]||Vs.tokyo,Rn=df(Qn.get("lang")),qo=Rn.startsWith("zh"),tn=pf(Rn,Ic),on=Qn.has("pr")||navigator.connection?.saveData||navigator.deviceMemory<=4,Gs=(...i)=>new G(...i),Be=i=>new Yt(i),Cn=Yi.clamp,Or=Math.PI,Ji=Or/180,Ie=(i,t={})=>{parent!==self&&parent.postMessage({...t,t:i,tk:1},location.origin)},ji=Object.entries(Vs).map(([i,t])=>({id:i,name:Yr(i,t,Rn),lat:t[1],lon:t[2],model:t[5],height:t[6],radius:t[7],type:tn("Landmark","\u5730\u6807")})),Wx=ji.map(tf).map(Cc),Xx=ji.filter(i=>Vs[i.id][0]===Hx[0]).map(i=>[i.id,i.name,i.lon,i.lat]),Yx=De;document.documentElement.lang=Rn==="zh"?"zh-CN":Rn;document.title=tn("City view","\u57CE\u5E02\u666F\u89C2")+" \xB7 My Journey";var Te;try{Te=new zo({antialias:!on,alpha:!1,powerPreference:"low-power"})}catch{Ie("error"),Hs("#hint").textContent=parent!==self&&Qn.has("tour")?"":tn("This device cannot open 3D.","\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u663E\u793A 3D\u3002")}Te&&qx();function qx(){let i=qu(Hs("footer"),Hs("footer span"),Rn,document.body),t=!1,e=0;function n(C=!1){t||i.show(!1,C)}let s=new ar,r=new cn(43,1,1,5500),a=new zi,o=new vr,l=new Dn;Te.shadowMap.enabled=!on,Te.shadowMap.type=ki,Te.shadowMap.autoUpdate=!1;let c=document.createElement("div");c.style.cssText="position:fixed;inset:0",document.body.prepend(c),c.append(Te.domElement,Hs("#pins")),Te.domElement.tabIndex=0,Te.domElement.setAttribute("aria-label",tn("Drag to orbit. Pinch or scroll to zoom.","\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E\u3002"));let h=new Yo(r,c);c.addEventListener("pointerdown",C=>{c.hasPointerCapture(C.pointerId)&&C.target.setPointerCapture(C.pointerId)}),h.maxTargetRadius=on?525:735,h.minDistance=55,h.maxDistance=1870,h.minPolarAngle=.08,h.maxPolarAngle=1.33,h.enableDamping=!1,h.screenSpacePanning=!1,h.touches.ONE=Un.ROTATE,h.touches.TWO=Un.DOLLY_PAN;let f=Hs("#hint"),u=Hs("#pins"),d=Be("#f5dcbb"),g=Be("#619ac1");s.background=d,s.fog=new rr(d,67e-5);let _=new Uint8Array(16384),m=38401;for(let C=0;C<_.length;C++)m=Math.imul(1664525,m)+1013904223>>>0,_[C]=m>>>24;let p=new li(_,128,128,Ri);p.wrapS=p.wrapT=Ss,p.magFilter=qe,p.minFilter=yn,p.generateMipmaps=!0,p.needsUpdate=!0;let y=new Ve(new mr(4500,32,16),new Ze({side:We,depthWrite:!1,uniforms:{grain:{value:p},air:{value:s.fog.color},top:{value:g},base:{value:d},sunPos:{value:Gs()},shine:{value:1},dusk:{value:0}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;}",fragmentShader:`varying vec3 dir;uniform vec3 top,base,sunPos,air;uniform float shine,dusk;uniform sampler2D grain;
   float cirrus(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return texture2D(grain,(i+f+.5)/128.).r;
   }
   void main(){
    vec3 n=normalize(dir);
    float a=max(0.,dot(n,normalize(sunPos)));
    float altitude=clamp(n.y*3.48,0.,1.);
    vec3 col=mix(base,top,pow(altitude,.63));
    col+=vec3(.065,.052,.031)*dusk*shine*(1.-smoothstep(.0,.09,abs(n.y)));
    if(n.y>0.){
     vec2 p=vec2(n.x+.36*n.z,n.z-.36*n.x)/(n.y+.065);
     float f=.52*cirrus(p*1.5)+.28*cirrus(p*3.3)+.14*cirrus(p*6.7)+.06*cirrus(p*15.);
     float cloud=smoothstep(.443,.731,f)*smoothstep(.0,.089,n.y);
     float lightEdge=smoothstep(.439,.58,f)*(1.-smoothstep(.57,.69,f));
     vec3 veil=mix(vec3(.78,.87,.98),vec3(1.,.68,.43),dusk);
     vec3 vapor=veil*(.66+.4*lightEdge+.13*a)+top*.22;
     col=mix(col,mix(top*.83,vapor,shine),cloud*(.70+.082*dusk));
     if(shine<.12){
      vec2 cell=vec2(atan(n.x,n.z),n.y)*232.;
      float star=step(.995,texture2D(grain,(floor(cell)+.5)/128.).r);
      col+=vec3(.36,.44,.6)*star*(1.-cloud)*smoothstep(.06,.25,n.y)*(1.-smoothstep(.015,.32,length(fract(cell)-.5)));
     }
    }
    col+=vec3(1.,.64,.29)*shine*(pow(a,12.)*.35+pow(a,320.)*.66+smoothstep(.99972,.99982,a));
    gl_FragColor=vec4(mix(air,col,smoothstep(-.091,.137,n.y)),1.);
    #include <colorspace_fragment>
   }`}));y.renderOrder=12,s.add(o,a,a.target,l,y),a.castShadow=!0,a.shadow.mapSize.setScalar(innerWidth<650?1024:2048);function b(C){Object.assign(a.shadow.camera,{left:-C,right:C,bottom:-C,top:C,near:12,far:2150}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=C/(innerWidth<650?1160:2050),a.shadow.bias=-16e-5,a.shadow.radius=1.33}b(365);let A=new li(new Uint8Array(320*320*(on?1:2)),320,320,on?Ri:Jn);A.magFilter=qe,A.minFilter=yn,A.generateMipmaps=!0,A.needsUpdate=!0;let S=new li(new Uint8Array(320*320),320,320,Ri);S.magFilter=qe,S.minFilter=yn,S.generateMipmaps=!0,S.needsUpdate=!0;let E=C=>{C.uniforms.elevations={value:S},C.uniforms.groundMask={value:A},C.fragmentShader=`uniform sampler2D groundMask,elevations;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
   if(wp.y<2.9){
    vec2 loc=wp.xz/480.+.5;
    float falloff=(1.-smoothstep(.355,.491,max(abs(loc.x-.5),abs(loc.y-.5))))*(1.-smoothstep(.45,2.9,wp.y));
    float occ=.39*textureLod(groundMask,loc,.39).r+.32*textureLod(groundMask,loc,1.85).r;
    outgoingLight*=1.-falloff*occ;
   }
   // Approximate sky visibility at two scales. Taller neighbours cut
   // skylight in courtyards; roofs remain bright above the local horizon.
   vec2 local=wp.xz/640.+.5;
   float edgeFade=1.-smoothstep(.36,.49,max(abs(local.x-.5),abs(local.y-.5)));
   if(edgeFade>0.){
    float mass=textureLod(elevations,local,3.4).r*510.;
    float nearMass=textureLod(elevations,local,1.65).r*510.;
    float occlusion=.26*smoothstep(1.,17.,mass-wp.y)+.19*smoothstep(.5,6.,nearMass-wp.y);
    outgoingLight*=vec3(1.)-vec3(1.,.92,.79)*(edgeFade*occlusion);
   }
   #include <opaque_fragment>`)},x=new Ve(new qn(16e3,16e3),new sn({color:10000531}));x.rotation.x=-Or/2,x.position.y=-.2,x.receiveShadow=!0,s.add(x);let w={value:0},O={value:0},I=new sn({vertexColors:!0,side:ke,flatShading:!0}),L=on?null:Zu(s,O);I.shadowSide=We,I.onBeforeCompile=C=>{U(C),E(C),C.uniforms.dark=O,C.uniforms.sunset=w,C.uniforms.grain={value:p},C.vertexShader=`varying vec2 pane;varying vec3 wp;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pane=uv;wp=position;`),C.fragmentShader=`varying vec2 pane;varying vec3 wp;uniform float dark,sunset;uniform sampler2D grain;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 delta=fwidth(pane);
   float density=max(delta.x,delta.y);
   float detail=1.-smoothstep(.103,.53,density);
   if(pane.y>=0.){
    // Seven facade families. Interior lights use a building-specific phase so
    // adjacent towers never repeat the same grid of lit rooms.
    vec2 win=fract(pane);
    float edge=abs(win.x-.5);
    float variety=fract(dot(diffuseColor.rgb,vec3(7.2,14.5,33.7)));
    vec2 cell=floor(pane)+floor(vec2(39.,94.)*variety);
    float g=textureLod(grain,(cell+.5)/128.,0.).r;
    float family=floor(pane.x/512.);
    float tower=step(4.,family);
    float office=step(4.5,family);
    float balcony=1.-step(.5,abs(family-3.));
    float cottage=1.-step(1.5,family);

    // A window frame covers a fraction of a pixel at oblique angles.
    // Integrate its horizontal and vertical edges separately.
    vec2 aa=clamp(.53*delta,vec2(.022),vec2(.214));
    float trim=abs(win.y-.531);
    float glass=(1.-smoothstep(.316-aa.x,.316+aa.x,edge))*(1.-smoothstep(.266-aa.y,.266+aa.y,trim));
    float sheet=(1.-smoothstep(.463-aa.x,.463+aa.x,edge))*(1.-smoothstep(.386-aa.y,.386+aa.y,trim));
    float ribbon=(1.-smoothstep(.475-aa.x,.475+aa.x,edge))*(1.-smoothstep(.244-aa.y,.244+aa.y,trim));
    glass=mix(glass,ribbon,step(1.5,family));
    glass=mix(glass,sheet,office);
    float tone=textureLod(grain,(cell+vec2(4.,.25))/128.,0.).r;
    float sunlit=clamp(dot(reflectedLight.directDiffuse,vec3(1.25)),0.,1.);
    vec3 eye=normalize(vViewPosition);
    float fresnel=1.-clamp(dot(normal,eye),0.,1.);
    vec3 reflection=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
    // Sample the same local skyline as the occlusion pass. As the camera
    // orbits, neighbouring blocks slide across the curtain wall in reflection.
    vec2 samplePoint=wp.xz+reflection.xz*(38.+21.*variety);
    vec2 screenUV=samplePoint/640.+.5;
    float rim=1.-smoothstep(.38,.5,max(abs(screenUV.x-.5),abs(screenUV.y-.5)));
    float horizon=mix(32.,textureLod(elevations,screenUV,1.3).r*510.,rim);
    float layer=smoothstep(-11.,11.,wp.y+reflection.y*45.-horizon);
    float skyBand=clamp(.36+reflection.y*.44+wp.y*.0015,0.,1.);
    vec3 reflectedSky=mix(vec3(.045,.107,.166),vec3(.32,.572,.751),skyBand);
    reflectedSky=mix(reflectedSky,vec3(.73,.4,.24)*(.71+.29*skyBand),sunset*.45);
    vec3 facing=mix(vec3(.014,.033,.057),vec3(.12,.22,.29),smoothstep(0.,155.,wp.y));
    vec3 refl=mix(facing,reflectedSky,layer*.73)*(.46+.45*sunlit+.23*fresnel);
    refl+=vec3(.21,.33,.39)*fresnel*fresnel*.63;
    float tint=textureLod(grain,vec2(variety,.71),0.).r;
    refl*=mix(vec3(.71,.85,1.),vec3(1.21,.94,.76),tint);
    // Broad reflected sky gradients run across multiple storeys. Reflections
    // move with the viewing direction, while the glazing stays pinned.
    float band=textureLod(grain,reflection.xz*.081+wp.xz*.00044+wp.yy*vec2(.00025,-.0006),1.).r;
    refl*=.534+.276*tone+.125*win.y*detail+.458*band;
    refl+=vec3(.11,.136,.158)*smoothstep(.52,.84,band)*layer*tower;
    refl*=1.-dark*.89;
    if(tower>.5)refl+=vec3(.036,.057,.068)*layer*(1.-dark*.75);
    // Break up the repeated mirror image with individual glazing units.
    // Use the local height mask, not another render of the street.
    vec2 ll=wp.xz/640.+.5;
    vec2 viewDir=reflection.xz;
    vec2 loc=ll+viewDir*(18./640.);
    float insideMask=1.-smoothstep(.39,.495,max(abs(loc.x-.5),abs(loc.y-.5)));
    float ridge=textureLod(elevations,loc,.65).r*510.;
    float shadeLine=smoothstep(-3.,3.,ridge-wp.y-reflection.y*18.);
    vec3 skyTint=mix(vec3(.43,.67,.94),vec3(.98,.59,.31),sunset);
    float sheen=(.07+.33*fresnel)*layer;
    refl=mix(refl,skyTint*(.40+.45*skyBand),sheen*(1.-dark));
    refl*=1.-insideMask*shadeLine*.44;
    refl*=.68+.47*textureLod(grain,(floor(cell*vec2(1.,.21))+.5)/128.,0.).r;
    float zone=textureLod(grain,(floor(cell*vec2(.26,1.))+.5)/128.,0.).r;
    float glow=smoothstep(.648-.18*variety,.803-.18*variety,mix(g,zone,.53))*(.41+.47*tone);
    vec3 lamp=mix(vec3(1.,.52,.16),vec3(.69,.84,.98),smoothstep(.81,.98,g))*(.79+.42*g);
    float blind=smoothstep(.0,.07,abs(win.x-.5));
    vec3 interior=(refl+lamp*dark*glow)*mix(1.,.76+.24*blind,detail);
    // A dropped ceiling and offset blinds make a lit floor read as a room.
    float blinds=smoothstep(.83,.875,win.y+.49*step(.67,tone)*g);
    interior=mix(interior,mix(vec3(.205,.23,.23),vec3(.48,.34,.19)*glow+.013,dark),.59*blinds*detail);
    interior+=vec3(.13,.10,.06)*office*detail*glow*smoothstep(.68,.8,win.y);
    interior*=1.-.47*detail*(1.-smoothstep(.0,.17,win.x));
    interior*=1.-.25*detail*(1.-smoothstep(.0,.13,1.-win.y));
    // Smooth interior lights to a weighted average below one pixel.
    interior=mix(refl+vec3(.148,.099,.059)*dark,interior,smoothstep(.0,.4,detail));
    // The vertical piers, parapets and sash bars disappear progressively
    // below a pixel rather than flickering across a distant facade.
    float post=1.-smoothstep(.009,.044+aa.x*.24,abs(fract(pane.x/(2.+floor(variety*4.)))-.5));
    float fine=1.-smoothstep(.053,.224,density);
    float pilaster=1.-smoothstep(.022,.072,abs(win.x-.5));
    float mullion=1.-smoothstep(.018,.042,abs(win.y-.61));
    float transom=1.-smoothstep(.028,.068,abs(win.y-.81));
    float cap=1.-smoothstep(.018,.07,abs(win.y-.28));
    if(detail>.015){
     interior*=1.-fine*(.375*pilaster+.28*mullion*cottage);
     outgoingLight*=1.-fine*.31*transom;
     outgoingLight+=vec3(.13,.11,.09)*fine*cap*(1.-dark)*(.3+.7*sunlit);
     if(family<1.5){
      float bay=smoothstep(.30,.32,edge)*(1.-smoothstep(.39,.415,edge));
      outgoingLight*=1.-.55*detail*bay*smoothstep(.21,.28,win.y)*(1.-smoothstep(.8,.86,win.y));
      if(family<.5)outgoingLight*=.86+.14*smoothstep(.1,.29,fract(win.x*9.));
     }else if(family==4.){
      glass*=1.-.72*smoothstep(.26,.39,edge);
      outgoingLight*=1.-.32*detail*smoothstep(.32,.45,edge);
     }else if(family>5.5){
      interior+=vec3(.018,.047,.069)*(.5+tone*.5)*(1.-dark);
      outgoingLight=mix(outgoingLight*.61,interior,.265);
     }
    }
    // Deep spandrel beams and penthouse bands, varying with the facade.
    float slab=1.-smoothstep(.017,.057,abs(win.y-.06));
    float expansion=1.-smoothstep(.003,.027,abs(fract(pane.y*.25)-.014));
    outgoingLight*=1.-(.37*slab+.26*expansion*tower)*detail;
    outgoingLight*=.95+.1*zone*detail;
    // Sun shields and shadowed openings remain legible at street scale.
    float reveals=smoothstep(.20,.41,trim);
    outgoingLight*=1.-fine*(.18*reveals+.17*step(.462,edge));
    float glazed=mix(.29+.29*office,glass,detail);
    glazed*=1.-post*.60*detail*tower;
    float spine=1.-smoothstep(.048,.078+aa.x*.065,abs(fract(pane.x/(6.+floor(tint*7.)))-.5));
    float lobby=smoothstep(.83,.95,fract((pane.y+.5)/(8.+floor(variety*7.))));
    glazed*=1.-tower*detail*(.39*spine+.31*lobby);
    glazed*=1.-.47*detail*cap*cottage;
    outgoingLight*=1.+tower*post*.18*detail;
    outgoingLight=mix(outgoingLight,interior,glazed);
    outgoingLight*=.58+.42*smoothstep(.0,17.,wp.y);
    float sunSide=clamp(sunlit*.87,.0,1.);
    float stone=texture2D(grain,vec2(pane.x*.064,pane.y*.016)).r;
    outgoingLight*=1.+(.28*stone-.14)*(1.-glazed)*detail;
    outgoingLight+=fine*sunSide*(1.-dark)*.075*vec3(1.,.88,.61)*(1.-smoothstep(.006,.034,abs(win.y-.087)));
    // Recessed openings: under-lintel shade, sill and balcony rails.
    float rail=smoothstep(.18,.21,win.y)*(1.-smoothstep(.29,.32,win.y));
    float recess=smoothstep(.68,.92,win.y);
    outgoingLight*=1.-detail*recess*(.24+.4*balcony);
    outgoingLight=mix(outgoingLight,vec3(.19,.20,.21)*(.31+sunlit*.57)*(1.-dark*.77),rail*balcony*detail);
    outgoingLight+=fine*(1.-dark)*(.024+.098*sunlit)*(1.-smoothstep(.0,.048,abs(win.y-.19)))*vec3(.92,.88,.8);
    outgoingLight*=1.-.31*detail*smoothstep(.88,.96,win.y);

    if(pane.y<1.&&wp.y<6.&&detail>.22&&family>1.5){
     // Storefront glazing, slim metal frames and a projecting transom.
     float door=smoothstep(.06,.08,win.x)*(1.-smoothstep(.92,.95,win.x));
     float opening=door*smoothstep(.07,.1,win.y)*(1.-smoothstep(.66,.71,win.y));
     vec3 display=mix(vec3(.027,.058,.08),vec3(.36,.23,.126),.23+.55*dark);
     display*=.53+.45*tone+.35*win.y;
     display*=.33+.67*smoothstep(.01,.04,edge);
     outgoingLight=mix(outgoingLight,display,opening*detail);
     if(variety>.65){
     float fascia=smoothstep(.70,.75,win.y)*(1.-smoothstep(.93,.96,win.y));
     vec3 band=variety>.84?vec3(.026,.43,.52):vec3(.85,.12,.044);
     outgoingLight=mix(outgoingLight,band*(.75+dark*.55),fascia*detail);
     }
    }
   }else if(pane.y< -22.){
    float side=abs(pane.y+24.);
    float edge=1.-smoothstep(.027,.06,abs(side-.82));
    float gutter=smoothstep(.84,.88,side);
    float tex=texture2D(grain,wp.xz*.032).r;
    outgoingLight*=.84+.21*tex-.29*gutter;
    outgoingLight+=edge*vec3(.27,.27,.24)*(1.-smoothstep(.08,.35,delta.y))*(1.-dark*.86);
    outgoingLight+=dark*vec3(.026,.013,.004);
   }else if(pane.y< -19.){
    vec2 grill=vec2(pane.x,-pane.y-20.);
    float ring=length(grill-.5);
    float fan=smoothstep(.056,.083,ring)*(1.-smoothstep(.32,.38,ring));
    outgoingLight*=1.+.45*(1.-smoothstep(.007,.034,abs(ring-.392)));
    float slot=1.-smoothstep(.08,.36,abs(fract(grill.x*9.)-.5));
    outgoingLight*=.86-.61*fan+.49*slot*detail;
   }else if(pane.y< -16.){
    if(abs(dot(normal,viewMatrix[1].xyz))<.99){
     float line=fract(wp.y*.274);
     float grain=fract(dot(floor(wp*vec3(.131,.274,.131)),vec3(.157,.639,.29)));
     float strip=smoothstep(.15,.31,line)*(1.-smoothstep(.74,.91,line));
     strip=mix(strip,.5,smoothstep(.5,2.7,fwidth(wp.y)));
     outgoingLight*=.86-.34*strip;
     outgoingLight+=vec3(.015,.033,.051)*strip*(1.-dark);
     outgoingLight+=mix(vec3(.23,.127,.062),vec3(.121,.162,.187),step(.884,grain))*dark*strip*(.117+.8*smoothstep(.47,.85,grain));
    }
   }else if(pane.y< -14.){
    float rib=1.-smoothstep(.025,.19,abs(fract(pane.x*2.95)-.5));
    float tile=1.-smoothstep(.06,.19,abs(fract(wp.y*5.2)-.5));
    outgoingLight*=.91+(.26*rib-.31*tile)*(1.-smoothstep(.076,.54,delta.x));
   }else if(pane.y< -10.){
    float a=abs(pane.y+12.);
    float aa=max(.014,delta.y*.58);
    float rail=1.-smoothstep(.058-aa,.058+aa,abs(a-.48));
    float tie=1.-smoothstep(.12,.22,abs(fract(pane.x*1.12)-.5));
    outgoingLight*=1.-.44*tie*(1.-smoothstep(.62,.83,a))*(1.-smoothstep(.25,1.1,delta.x));
    outgoingLight=mix(outgoingLight,vec3(.58,.54,.5)*(1.-.84*dark),rail*(1.-smoothstep(.4,1.,delta.y)));
   }else if(pane.y< -5.5){
    // Dark asphalt with warm pools at regular intervals and double lane paint.
    float side=abs(pane.y+8.);
    float grit=texture2D(grain,wp.xz*.043).r;
    float tracks=abs(fract(side*2.09)-.5);
    outgoingLight*=.82+.28*grit+.093*smoothstep(.24,.41,tracks);
    outgoingLight*=1.-.28*smoothstep(.91,1.,side);
    float edgeAA=max(.006,delta.y*.62);
    float lineLOD=1.-smoothstep(.08,.38,delta.y);
    float border=1.-smoothstep(.022-edgeAA,.022+edgeAA,abs(side-.915));
    float mid=1.-smoothstep(.021-edgeAA,.021+edgeAA,side);
    outgoingLight=mix(outgoingLight,vec3(.88,.85,.75)*(1.-dark*.76),border*lineLOD);
    outgoingLight=mix(outgoingLight,vec3(.89,.64,.27)*(1.-dark*.7),mid*lineLOD);
    float glow=1.-smoothstep(.07,.55,length(vec2((fract(pane.x/32.)-.5)*2.,(side-.82)*.7)));
    outgoingLight+=dark*(vec3(.06,.032,.014)+vec3(.34,.16,.047)*glow);
    float dash=(1.-smoothstep(.007,.023,abs(side-.46)))*(1.-smoothstep(.48,.52,fract(pane.x*.14)));
    outgoingLight+=vec3(.28,.28,.24)*dash*(1.-smoothstep(.22,1.25,delta.x));
   }else if(pane.y< -4.5){
    // Matte membrane roofs and subtle weathering, with distant seams filtered.
    float fleck=texture2D(grain,wp.xz*.008).r;
    float mottled=texture2D(grain,wp.xz*.0016).r;
    float line=1.-smoothstep(.022,.076,abs(fract(pane.x*.43)-.5));
    vec2 seam=abs(fract(wp.xz*vec2(.22,.096))-.5);
    float panels=1.-smoothstep(.008,.043,min(seam.x,seam.y));
    float roofLOD=1.-smoothstep(.32,1.32,length(fwidth(wp.xz)));
    float stain=texture2D(grain,wp.xz*.051).r;
    outgoingLight*=.67+.2*fleck+.19*mottled+.14*stain-.077*line*(1.-smoothstep(.35,1.6,delta.x));
    outgoingLight*=1.-.14*panels*roofLOD;
    vec2 deck=abs(fract((wp.xz+vec2(.4,.7))*.19)-.5);
    float seal=1.-smoothstep(.004,.024,min(deck.x,deck.y));
    float gravel=texture2D(grain,wp.xz*.027).r;
    outgoingLight*=.84+.30*gravel-.19*seal*roofLOD;
    outgoingLight*=.82+.28*smoothstep(.19,.58,mottled);
   }else if(pane.y< -3.5){
    vec2 paving=wp.xz*vec2(.88,1.36);
    paving.x+=.5*mod(floor(paving.y),2.);
    vec2 joints=.5-abs(fract(paving)-.5);
    float seam=1.-smoothstep(.02,.06,min(joints.x,joints.y));
    float tile=textureLod(grain,(floor(paving)+.5)/128.,0.).r;
    outgoingLight*=.77+.17*texture2D(grain,wp.xz*.009).r+.20*texture2D(grain,wp.xz*.076).r;
    outgoingLight*=1.-(.21*seam+.17*(.5-tile))*(1.-smoothstep(.21,1.16,length(fwidth(wp.xz))));
   }else if(pane.y< -2.5){
    vec2 rippleUV=wp.xz*vec2(.002,.016);
    float wave=texture2D(grain,rippleUV).r;
    float fresnel=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.);
    vec3 water=mix(vec3(.009,.095,.122),vec3(.19,.39,.49),fresnel+.28*wave);
    vec3 cloud=texture2D(grain,wp.xz*.00035).rrr;
    water=mix(water,vec3(.51,.24,.11),sunset*cloud*.7);
    outgoingLight=water*(.73+.4*cloud)*(1.-dark*.89)+.2*outgoingLight;
    outgoingLight+=vec3(.39,.57,.67)*smoothstep(.77,.98,wave)*(.42-.35*dark);
   }else if(pane.y< -1.5){
    // Work in ground metres. Shade only mapped green surfaces, leaving
    // sand, rails, crops and paths out of the turf treatment.
    vec2 p=wp.xz;
    if(diffuseColor.g>diffuseColor.r){
     vec2 cut=mat2(.8,.6,-.6,.8)*p;
     float pixel=max(length(dFdx(p)),length(dFdy(p)));
     float field=texture2D(grain,p*.00034).r;
     float wet=texture2D(grain,cut*.0011).r;
     float moss=texture2D(grain,vec2(cut.x*.039,cut.y*.053)).r;
     // Only the open-lawn palette is above this threshold. Leave the
     // mapped wood, pitch and their existing light response intact.
     float lawn=step(.22,diffuseColor.r);
     vec3 tone;
     float nap,patchTone=0.;
     if(lawn>0.){
      // Ground-scale moisture patches remain legible when blades become
      // subpixel. Offset two noise layers to avoid obvious planting rows.
      vec2 drift=vec2(wet-.5,field-.5);
      patchTone=texture2D(grain,p*.00286+drift*.012).r;
      float stalk=texture2D(grain,cut*vec2(.012,.0064)+drift*.016).r;
      float dew=smoothstep(.24,.78,.47*field+.38*wet+.15*patchTone);
      tone=mix(vec3(.86,.86,.55),vec3(.31,.60,.70),dew);
      nap=1.+.10*(field-.5)+.31*(patchTone-.5)+.42*(stalk-.5)+.38*(moss-.5);
      tone+=vec3(.15,.10,.025)*smoothstep(.58,.87,.76*stalk+.24*patchTone);
     }else{
      float stalk=texture2D(grain,p*.012).r;
      float dew=smoothstep(.22,.82,.43*field+.32*wet+.25*stalk);
      float woodland=1.-smoothstep(.08,.19,diffuseColor.r);
      float pass=sin(cut.x*.97+field*1.35+wet*.34);
      float rolled=(1.-woodland)*(1.-smoothstep(.48,2.2,pixel))*smoothstep(-.3,.3,pass);
      tone=mix(vec3(.70,.77,.62),vec3(.36,.62,.74),dew);
      tone=mix(tone,vec3(.75,.80,.69),woodland*.72);
      nap=1.+.14*(field-.5)+.16*(stalk-.5)+.38*(moss-.5)+.072*(rolled-.5);
     }
     // Two opposing grain directions describe leaf tips and dark gaps
     // at close range. Mip filters remove the fine layer on zoom out.
     if(pixel<.47){
      float fibre=texture2D(grain,cut*vec2(.23,.062)+wet*.0008).r;
      float crosscut=texture2D(grain,vec2(p.x+p.y*.48,p.y)*vec2(.14,.092)).r;
      float tufts=.58*fibre+.42*crosscut;
      float sharp=1.-smoothstep(.045,.43,pixel);
      nap+=sharp*(.45*(tufts-.5)+.18*smoothstep(.6,.82,tufts));
      float micro=texture2D(grain,p*.32).r;
      nap+=sharp*(.34*(micro-.5));
      tone+=sharp*vec3(.073,.046,.004)*smoothstep(.56,.91,fibre);
     }
     // Darken turf under trunks using the same metric ground mask.
     vec2 foot=wp.xz/480.+.5;
     vec2 contacts=textureLod(groundMask,foot,0.).rg;
     contacts*=1.-smoothstep(.40,.49,max(abs(foot.x-.5),abs(foot.y-.5)));
     float roots=contacts.r;
     // A soft fringe shades the grass side only, without recolouring water
     // or paving. A red-only texture on low-end devices reads zero in G.
     float verge=contacts.g*lawn;
     tone*=1.-vec3(.52,.37,.18)*verge;
     tone+=vec3(.070,.041,.004)*verge*(1.-verge)*4.*patchTone;
     outgoingLight*=tone*nap*mix(vec3(1.),vec3(.36,.32,.41),roots);
    }else{
     outgoingLight*=.49+.53*texture2D(grain,p*.00067).r+.31*texture2D(grain,p*.022).r+.18*texture2D(grain,p*.0013).r;
    }
   }
   #include <opaque_fragment>`)};let H={value:0},K=new sn({vertexColors:!0,side:ke}),R={value:0};K.shadowSide=We,K.onBeforeCompile=C=>{U(C),C.uniforms.gold=H,C.uniforms.dark=O,C.uniforms.grain={value:p},C.uniforms.sunset=w,C.uniforms.bouncedLight=R,C.vertexShader=`attribute vec4 lamp;varying vec4 lampLight;varying vec3 structure;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
structure=position;lampLight=lamp;`),C.fragmentShader=`varying vec4 lampLight;varying vec3 structure;uniform float dark,gold,sunset,bouncedLight;uniform sampler2D grain;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 eye=normalize(vViewPosition);
 vec3 n=transformDirectionByInverseViewMatrix(normal,viewMatrix);
 float grazing=1.-clamp(abs(dot(eye,normal)),0.,1.);
 float flood=.36+.68*abs(n.x)+.22*abs(n.z);
 float back=1.-smoothstep(-.7,.1,n.y);
 outgoingLight*=1.-.28*back;
 vec2 uvDetail=vec2(structure.x+structure.z,structure.y);
 float grainMask=texture2D(grain,uvDetail*.093).r;
 float age=texture2D(grain,uvDetail*.007).r;
 outgoingLight*=.77+.28*grainMask+.17*age;
 // Subtle warm bounce from paved forecourts onto shaded vertical faces.
 outgoingLight+=diffuseColor.rgb*vec3(1.,.91,.78)*bouncedLight*(1.-dark)*(1.-abs(n.y));
 // Distinguish the original palette's glazed bays, oxidised tile, painted
 // metal and gilt rails without expanding the landmark binary format.
 bool glazing=diffuseColor.b>diffuseColor.g*1.25&&diffuseColor.g>diffuseColor.r*1.95;
 if(glazing&&abs(n.y)<.58){
  float room=textureLod(grain,(floor(uvDetail*vec2(.279,.23))+.5)/128.,0.).r;
  float sky=clamp(.21+structure.y*.003+grazing*.43,0.,1.);
  vec3 sheen=mix(vec3(.011,.036,.065),vec3(.19,.43,.63),sky);
  sheen=mix(sheen,vec3(.48,.29,.19)*sky,sunset*.78);
  outgoingLight=mix(outgoingLight,sheen*(.66+.48*room),.58*(1.-dark));
  outgoingLight+=dark*vec3(.65,.36,.135)*smoothstep(.57,.8,room);
 }
 if(diffuseColor.r>.5&&diffuseColor.b<.2){
  float glint=pow(grazing,3.);
  outgoingLight+=vec3(.35,.24,.12)*glint*(1.-dark*.74);
 }
 outgoingLight*=.67+.33*smoothstep(-1.,6.,structure.y);
 float hot=smoothstep(.21,.58,diffuseColor.r-diffuseColor.g);
 float lantern=abs(sin(structure.y*.125))*.26+.74;
 flood*=lantern;
 // Fine stone courses and standing seams on close architectural details.
 vec2 facade=vec2(structure.x+structure.z,structure.y);
 float shade=1.-smoothstep(.34,1.6,fwidth(facade.x));
 if(diffuseColor.r>.13&&diffuseColor.r<.32&&diffuseColor.g<.21){
   float row=floor(facade.y);
   vec2 joint=fract(vec2(facade.x*.62+row*.52,facade.y));
   outgoingLight*=1.-.32*shade*(1.-smoothstep(.01,.093,min(joint.x,joint.y)));
 }
 if(diffuseColor.g>diffuseColor.r*2.&&diffuseColor.b<diffuseColor.g){
   float tile=fract((structure.x+structure.z)*2.45);
   float course=1.-smoothstep(.014,.14,abs(fract(structure.y*4.5)-.5));
   outgoingLight*=1.-.34*shade*(1.-smoothstep(.0,.19,tile))-.21*course*shade;
   outgoingLight+=vec3(.04,.07,.067)*grazing*(1.-dark);
 }
 outgoingLight+=dark*hot*vec3(.28,.119,.023);
 outgoingLight+=dark*vec3(.13,.073,.025)*smoothstep(.26,.98,n.y)*clamp(diffuseColor.r,0.,1.);
 outgoingLight+=sunset*vec3(.11,.056,.021)*max(n.y,0.);
 outgoingLight+=dark*gold*vec3(1.08,.46,.065)*(.52+.48*lantern)*(.69+.41*abs(normal.x));
 outgoingLight+=dark*vec3(.17,.085,.015)*(1.-smoothstep(.04,.14,diffuseColor.r))*step(.03,diffuseColor.g)*(1.-smoothstep(.055,.115,diffuseColor.g));
 // The flood is lamp light, so a face can only hand back a share of it. It was added at full strength whatever the
 // face's colour: on white plaster that came to five to eight times what the moon and the sky give the same wall, and
 // with no tone mapping it burnt out to a blue-white glow beside dark houses and grass (Kanazawa Castle, V284).
 // The paler and more neutral a face, the less of the flood it takes now. Saturated paint - Tokyo Tower's red,
 // vermilion halls, copper roofs - has no pale share and keeps what it had; nothing else in the picture changes.
 flood/=1.+3.4*min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
 // A landmark that is lit in a known way has its own lamps instead (night-lights.js): what they give this face,
 // and none of the general flood where they say so.
 flood*=lampLight.a;
 outgoingLight+=dark*diffuseColor.rgb*mix(vec3(.45,.61,1.),vec3(1.12,.55,.25),smoothstep(.21,.58,diffuseColor.r-diffuseColor.g))*flood;
 outgoingLight+=dark*diffuseColor.rgb*lampLight.rgb;
 #include <opaque_fragment>`)};let B={value:0},U=C=>{C.uniforms.eyeRange=B,C.fragmentShader=`uniform float eyeRange;
`+C.fragmentShader.replace("#include <fog_fragment>",`
   float depth=max(0.,vFogDepth-.86*eyeRange);
   // Clear the middle distance, preserving a soft falloff where the lower
   // detail vector tiles give way to the horizon. No radial ground mask.
   float optical=depth*fogDensity;
   float path=optical*(.39+.67*smoothstep(.76,1.92,optical));
   float air=1.-exp(-path*path);
   vec3 aerosol=fogColor*mix(vec3(.611,.762,.869),vec3(1.),smoothstep(.8,3.42,optical));
   gl_FragColor.rgb=mix(gl_FragColor.rgb,aerosol,air);`)},z=x.material;z.onBeforeCompile=C=>{C.vertexShader=`varying vec3 wp;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wp=(modelMatrix*vec4(position,1.)).xyz;`),C.fragmentShader=`varying vec3 wp;
`+C.fragmentShader,U(C),E(C),C.uniforms.grain={value:p},C.fragmentShader=`uniform sampler2D grain;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
   // Matt paving under unmapped surfaces. No synthetic roads or footprints.
   vec2 p=wp.xz;
   vec2 uv=p*vec2(.313,.485);
   float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
   vec2 cell=floor(uv);
   float tone=textureLod(grain,(cell+.5)/128.,0.).r;
   vec2 seam=abs(fract(uv)-.5);
   float joint=1.-smoothstep(.0,.039+footprint*.32,.5-max(seam.x,seam.y));
   float grit=texture2D(grain,p*.022).r;
   float broad=texture2D(grain,p*.0017).r;
   float dust=texture2D(grain,p*.00043).r;
   float level=1.-smoothstep(.12,.73,footprint);
   outgoingLight*=.61+.24*dust+.24*grit+.28*broad;
   outgoingLight*=1.+level*(.16*(tone-.5)-.24*joint);
   outgoingLight*=mix(vec3(.84,.89,.96),vec3(1.06,1.02,.98),smoothstep(.26,.69,dust));
   #include <opaque_fragment>`)};let q=new sn,k=new bi,Z=new ze,et=Lu(l,on,U),tt=Vu(l,on,O,U,p);q.onBeforeCompile=C=>{U(C),C.uniforms.dark=O,C.fragmentShader=`uniform float dark;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
   if(diffuseColor.r>.85&&diffuseColor.b<.62&&diffuseColor.g>.6)outgoingLight+=dark*vec3(1.1,.74,.32);
   #include <opaque_fragment>`)};function ut(C,Q){if(!Q.length)return;let J=new vn(C,q,Q.length);Q.forEach(([ft,F,ot,Pt,ue,ae,zt,ne],te)=>{Z.position.set(ft,F,ot),Z.scale.set(Pt,ue,ae),Z.rotation.y=zt,Z.updateMatrix(),J.setMatrixAt(te,Z.matrix),J.setColorAt(te,Be(ne))}),J.castShadow=!0,J.receiveShadow=!0,l.add(J)}function V(C,Q,J,ft,F){let ot=new Fe;ot.setAttribute("position",new Pe(C,3)),ot.setAttribute("color",new Pe(Q,3,!0)),J&&ot.setAttribute("uv",new Pe(J,2)),ft&&ot.setIndex(new Pe(ft,1)),ot.computeVertexNormals();let Pt=new Ve(ot,F);return Pt.castShadow=!0,Pt.receiveShadow=!0,l.add(Pt),Pt}let at=0,dt=!1,It=!1,ct,Bt,de=.47,Ot=!0,pe=!1,mt,Lt=[],kt,lt,Dt={left:0,right:0,top:0,bottom:0},Ft,Ne,xe=!1,ie=!1,ve=!1,Xe=0,N=!1,Ee,ye=0,Ae=[],wt=[],Ce=!1,Zt,Wt,T=0,v=0,X=[],ht=0,rt=!1,vt=!1,_t,it=0,st=0,gt=C=>[(C.lon-ct.lon)*Bt,(ct.lat-C.lat)*111319.49],P=(C,Q)=>({lat:ct.lat-Q/111319.49,lon:ct.lon+C/Bt});function $(C=!1){vt||(vt=C),!at&&!dt&&!It&&!document.hidden&&(at=requestAnimationFrame(Ht))}function nt(){if(bn){let C=innerWidth<=700;f.style.left=C?"calc(50% - 25px)":"",f.style.maxWidth=C?"min(75vw, calc(100vw - 84px))":""}if(Qn.has("tour")&&innerHeight<=450&&innerWidth>innerHeight){f.style.setProperty("top","50%","important"),f.style.transform="translate(-50%,0)";return}f.style.removeProperty("transform"),Dt.left>80&&innerWidth>700?f.style.setProperty("top","max(14px,env(safe-area-inset-top))","important"):f.style.pointerEvents==="none"?f.style.top="var(--edge,25%)":f.style.removeProperty("top")}function St(){let C=Math.max(200,innerWidth-Dt.left-Dt.right),Q=Math.max(180,innerHeight-Dt.top-Dt.bottom);return Math.min(840,Math.max(174,153*innerHeight/C,112*innerHeight/Q))}function xt(){let C=document.documentElement.clientWidth,Q=document.documentElement.clientHeight;if(!C||!Q)return;let J=Math.min(devicePixelRatio,on?1.1:1.65,Math.sqrt(19e5/(C*Q)));Te.getPixelRatio()!==J&&Te.setPixelRatio(J),(Te.domElement.width!==Math.floor(C*J)||Te.domElement.height!==Math.floor(Q*J))&&Te.setSize(C,Q),r.aspect=C/Q,Vr();let ft=$n(lt?.model);if(!Ce&&(ft||lt?.model===ks.model||lt?.model===an.id||lt?.height>120&&Qn.has("tour"))){let ot=Math.max(.49,(Q-Dt.top-Dt.bottom)/Q),Pt=ft?Xr(ft,C,Q,Dt,r.fov,!!Ee):lt.model===an.id?yc(C,Q,Dt,r.fov):lt.model===ks.model?St():Cn(lt.height*1.91/ot,218,1830);Mt(Pt),r.position.sub(h.target).setLength(Pt).add(h.target),h.update()}Ee&&$i(),r.setViewOffset(C,Q,(Dt.right-Dt.left)*.5,(Dt.bottom-Dt.top)*.5,C,Q);let F=document.body.style;F.setProperty("--edge",Math.max(Q*.21,Dt.top+58)+"px"),F.setProperty("--notice",Dt.top+34+"px"),(f.firstElementChild||f.style.pointerEvents==="none")&&nt(),$(!0)}function yt(C){let Q=C.hour??16,J=C.solarAltitude??C.alt??.45,ft=Cn((C.night??0)*1.4-.08,0,1),F=Cn(1-Math.abs(J)*2.35,0,1),ot=(Q-12)*.26+.67;O.value=Cn(Math.max(ft,C.lamps*.72||0),0,1),is=ft>.45?2:F>.4?1:0,Re?.view.setTime(is),g.copy(Be(2125493)).lerp(Be(4479381),F).lerp(Be(530478),ft),d.copy(Be(13492459)).lerp(Be(16758130),F).lerp(Be(14708037),Math.sin(Or*ft)*F).lerp(Be(2704488),ft**2),Q>15.5&&Q<18.75&&J<.19&&ft<.95&&(d.lerp(Be(15833448),.72),g.lerp(Be(4417440),.8)),s.fog.color.copy(Be(12048108)).lerp(Be(11973315),F).lerp(Be(926012),ft),y.material.uniforms.shine.value=1-ft,o.color.copy(Be(12048124)).lerp(Be(9283795),ft),o.groundColor.copy(Be(14796452)).lerp(Be(5919083),ft),o.intensity=1.08-ft*.28,a.color.copy(Be(16772044)).lerp(Be(16756333),F).lerp(Be(9943807),ft),w.value=F*(1-ft),o.color.lerp(Be(8622019),w.value*.5);let Pt=Cn(J*.76,.015,1.54);a.position.set(-Math.sin(ot),Math.min(4.25,Math.max(.26,Math.tan(Pt))),Math.cos(ot)).normalize().multiplyScalar(1100),y.material.uniforms.sunPos.value.set(-Math.sin(ot),Math.min(4.25,Math.tan(Pt)),Math.cos(ot)),y.material.uniforms.dusk.value=F,a.intensity=(3.92+1.05*F)*(1-ft)+.47*ft,Te.shadowMap.needsUpdate=!0,$()}function Ht(){if(at=0,!ct||dt||It||document.hidden||!r.view||Re?.shown)return;B.value=r.position.distanceTo(h.target),L?.draw(Te.domElement.height);for(let ot of Ae)ot.visible=O.value>.02&&!Ee;et.update(B.value),tt.update(r,B.value),y.position.copy(r.position),Te.render(s,r);let C=B.value,Q=2*C*Math.tan(r.fov*Ji/2)/innerHeight;if(vt){vt=!1;let ot=[1,2,5,10,20,50,100,200,500,1e3].filter(Pt=>Pt<=Q*88).pop()||1;Ie("view",{...P(h.target.x,h.target.z),name:lt?.name||"",span:Q*innerWidth/1e3,scale:ot+" m",scalePx:ot/Q,az:h.getAzimuthalAngle()})}let J=[];if(kt)J.push({...kt,name:"\u25CF",active:!0});else{lt?.name&&(!lt.height||lt.kind==="trip"||lt.address)&&J.push({...lt,active:!0});for(let ot of Lt)ot.id!==lt?.id&&J.push({...ot,name:ot.n,kind:"trip",active:ot.id===mt});Ot&&(pe||C<145)&&J.push(...X)}let ft=[],F=new Set;for(let ot of J){if(ft.length>=(lt?.height?3:5))break;let[Pt,ue]=gt(ot);if(Math.hypot(Pt,ue)>1e3)continue;let ae=Gs(Pt,kt?0:ot.address?ot.top||10:ot.height?Math.min(84,ot.height*.34):12,ue).project(r),zt=(1+ae.x)*r.view.fullWidth/2,ne=(1-ae.y)*r.view.fullHeight/2,te=Math.min(174,46+ot.name.length*(qo||Rn==="ja"||Rn==="ko"?12:7));if(ae.z>1||ae.z<0||!kt&&zt-te/2<70&&ne<Dt.top+100||!kt&&wt.some(([At,Jt,me,oe])=>zt+te/2+9>At&&zt-te/2-9<me&&ne+7>Jt&&ne-(ot.address?52:39)<oe)||!Ce&&!ot.active&&$n(lt?.model)&&Math.abs(zt-(innerWidth+Dt.left-Dt.right)*.5)<te/2+innerWidth*.33&&Math.abs(ne-(innerHeight+Dt.top-Dt.bottom)*.5)<innerHeight*.29||!kt&&(zt<Dt.left+7+te/2||zt>r.view.fullWidth-(bn?Math.max(64,Dt.right):Dt.right)-7-te/2||ne<Dt.top+57||ne>r.view.fullHeight-Dt.bottom-34||ft.some(([At,Jt,me])=>Math.abs(At-zt)<(me+te)/2+10&&Math.abs(Jt-ne)<46))||lt?.height&&!ot.active&&(Math.abs(zt-(innerWidth+Dt.left-Dt.right)*.5)<te/2+64||ne>innerHeight*.69))continue;ft.push([zt,ne,te]);let Vt=ot.kind+":"+ot.lat+":"+ot.lon;if(F.has(Vt))continue;F.add(Vt);let Qt=[...u.children].find(At=>At.dataset.key===Vt);Qt||(Qt=document.createElement("button"),Qt.dataset.key=Vt,u.append(Qt));let Gt=kt?"target":ot.address?"active building-pin":ot.active?"active":"";Qt.className!==Gt&&(Qt.className=Gt),Qt.textContent!==ot.name&&(Qt.textContent=ot.name),Qt.style.left=Math.round(zt)+"px",Qt.style.top=Math.round(ne)+"px",Qt.style.setProperty("--dot",ot.bg||"#157866"),Qt._placeId=ot.id??ot.name,Qt.onclick=()=>{Ie("mapInteraction"),kt||Ie("pick",{...ot,type:ot.type||tn("Place","\u5730\u70B9")})}}for(let ot of[...u.children])F.has(ot.dataset.key)||ot.remove()}function se(){Ee&&(Ee(),Ee=null,ye=0,Te.shadowMap.needsUpdate=!0)}function pt(){Et=null,Ct(),An(),se(),tt.reset(),et.reset(),N=!1,Xe=0,h.minDistance=55,Ft?.abort(),Ne=null,xe=!1,e=0,ie=!1,ve=!1,_t=[],Zt?.abort(),Wt?.terminate(),Wt=null,T++,clearTimeout(it),clearTimeout(st);for(let C of[...l.children])l.remove(C),C.isInstancedMesh?C.dispose():C.geometry.dispose(),C.userData.ownsMaterial&&C.material.dispose();S.image.data.fill(0),S.needsUpdate=!0,A.image.data.fill(0),A.needsUpdate=!0,L?.clear(),Ae.length=0,u.replaceChildren(),X=[],ht=0,rt=!1,v=0}async function Xt(C,Q,J="default",ft="auto"){let F=await fetch(C,{credentials:"omit",referrerPolicy:"origin",signal:Q,redirect:"error",cache:J,priority:ft});if(!F.ok)throw Error("network");return F}async function re(C,Q,J){let ft=new Uint8Array(await(await Xt(Yx[C.model],J)).arrayBuffer());if(Q!==T||J.aborted)return!1;let F=hf.map(At=>Be("#"+At).toArray().map(Jt=>Math.round(Jt*255))),{d:ot,nv:Pt,nt:ue}=ff(ft,F.length),ae=new Float32Array(ue*9),zt=new Uint8Array(ue*9),ne=new Uint8Array(ue);for(let At=0;At<ue;At++){let Jt=8+Pt*6+At*7;ne[At]=ot.getUint8(Jt+6);for(let me=0;me<3;me++){let oe=ot.getUint16(Jt+me*2,!0)*6+8;for(let He=0;He<3;He++)ae[At*9+me*3+He]=ot.getInt16(oe+2*He,!0)/40;zt.set(F[ot.getUint8(Jt+6)],At*9+me*3)}}let[te,Vt]=gt(C),Qt=V(ae,zt,null,null,K);Qt.geometry.setAttribute("lamp",new Pe(Ku(C.model,ae,ne),4,!0));let Gt=ju(C.model,O);return Gt&&(Gt.position.set(te,.3,Vt),l.add(Gt),Ae.push(Gt)),Qt.userData.feature=C.pin||C,Qt.position.set(te,0,Vt),Qt.rotation.y=$n(C.model)?.yaw??(C.model==="station"?-.37:C.model==="empire"?-.506:C.model==="sapporotower"?.17:C.model===an.id?an.yaw:.26),L?.tower(C.model,te,Vt,Qt.rotation.y),rt=!0,Te.shadowMap.needsUpdate=!0,$(),lt?.model===C.model&&(ve=!0,xe&&Br()),!0}let Et,Me;function Ge(){if(!ct||!lt||(lt.model&&!ve&&ie&&(delete lt.model,delete lt.height,delete lt.radius,lt.address=!0),!lt.address))return;let Q=new Ps(Gs(0,1450,0),Gs(0,-1,0),0,1451).intersectObjects(l.children.filter(At=>!At.isInstancedMesh),!1),J=Cn(Q[0]?.point.y||0,0,980),ft=J;if(J>170&&Q[0].object.material===I){let At=Q[0].object;if(Et!==At.id){let Jt=At.geometry.attributes.position.array,me=Math.min(18,J*.035)**2;for(let oe=1;oe<Jt.length;oe+=3){let He=Jt[oe];He>ft&&He<J*1.35&&Jt[oe-1]**2+Jt[oe+1]**2<me&&(ft=He)}Et=At.id,Me=ft}else ft=Math.max(ft,Me)}if(ft>3&&(h.minDistance=55),lt.top=ft+Math.max(3,ft*.012),Ce||lt.height||lt.framed)return;lt.framed=!0,s.fog.density=on?.00104:88e-5;let F=lt.vicinity&&ft<30,ot=S.image.data,Pt=0;if(ft<95&&r.aspect<.95)for(let At=-24;At<=24;At+=3)for(let Jt=-24;Jt<=24;Jt+=3)At*At+Jt*Jt<=576&&ot[(160+Jt)*320+160+At]*2>Math.max(53,ft+20)&&Pt++;let ue=l.children.filter(At=>At.userData.feature?.height>125&&Math.hypot(At.position.x,At.position.z)<105),ae=ue.length?Cn(212/r.aspect,335,475):Pt>=7?Math.min(355,142/r.aspect):0,zt=Math.max(F?Math.min(414,Math.max(300,158/r.aspect)):224,2.15*ft,ae),ne=ue.length?.86:ft>120?.51:ft>48?.56:F?.515:.55,te=1/0,Vt=de,Qt=ne;for(let At=0;At<12;At++){let Jt=de+At*Or/6,me=Math.sin(Jt),oe=Math.cos(Jt),He=Math.min(At,12-At)*.056,Gr=ne;for(let Ii of ue){let{x:Li,z:Hr}=Ii.position,Di=Li*me+Hr*oe,Wr=Math.abs(Li*oe-Hr*me);He+=Di>0&&Wr<(Ii.userData.feature.radius||20)+8?12:Math.max(0,18-Wr)*.09}for(let Ii of[-8,0,8]){let Li=0;for(let Di=10;Di<Math.min(298,zt*.85);Di+=3){let Wr=Math.floor(160+(Di*me+Ii*oe)*.5),mf=Math.floor(160+(Di*oe-Ii*me)*.5),Tc=ot[mf*320+Wr]*2;Tc<=ft+1.75||(Li=Math.max(Li,(Tc-ft+2)/Di))}let Hr=Math.min(3,Li);He+=Hr*(Ii?.38:1.45),Ii||(Gr=Cn(Math.atan(Li)+.085,ne,.96))}He<te&&(te=He,Vt=Jt,Qt=Gr)}de=Vt,ne=Qt,Mt(zt);let Gt=ft*(ft>170?.51:.46);h.cursor.set(0,Gt,0),h.target.set(0,Gt,0),r.position.set(zt*Math.sin(de)*Math.cos(ne),h.target.y+zt*Math.sin(ne),zt*Math.cos(de)*Math.cos(ne)),h.update()}function Vn(C){if(C.kanazawaMatched===!1){let F=l.children.find(ot=>ot.userData.feature?.model===an.id);if(F){l.remove(F),delete F.userData.feature,F.geometry.dispose();let ot=l.children.filter(Pt=>Pt.userData.feature);rt=ot.length>0,ve=ot.some(Pt=>lt?.model===Pt.userData.feature?.model),lt?.model===an.id&&(delete lt.model,delete lt.height,delete lt.radius),Te.shadowMap.needsUpdate=!0}}e++;let Q=S.image.data;for(let F=0;F<Q.length;F++)Q[F]=Math.max(C.elevations[F],Q[F]);S.needsUpdate=!0;let J=A.image.data;if(on)for(let F=0;F<J.length;F++)J[F]=Math.max(C.mask[F],J[F]);else{for(let F=0;F<C.mask.length;F++)J[2*F]=Math.max(C.mask[F],J[2*F]);if(C.fringe)for(let F=0;F<C.fringe.length;F++)J[2*F+1]=Math.max(C.fringe[F],J[2*F+1])}A.needsUpdate=!0,V(C.pos,C.col,C.uv,C.idx,I),ht+=C.count;let ft=[];if(tt.add(C.trees),et.add(C.grass),!lt?.height&&C.grass&&(!lt?.top||lt.top<6)){for(let F=0;F<C.trees.length;F+=3)C.trees[F]**2+C.trees[F+1]**2<21**2&&Xe++;for(let F=0;F<C.grass.length;F+=2)if(C.grass[F]**2+C.grass[F+1]**2<14**2){N=!0;break}N&&(h.minDistance=Xe>4?53:Xe>2?33:18)}on||af(ft,C.cars,C.lights||[],L?.street,l,O,U),ut(k,ft);for(let F of C.poi)X.push({...P(F.x,F.z),en:F.en,zh:F.zh,name:qo?F.zh:Rn==="ja"&&F.ja?F.ja:F.en,ja:F.ja,type:F.type.replaceAll("_"," "),k:F.k,rank:F.rank});X.sort((F,ot)=>F.rank-ot.rank),Te.shadowMap.needsUpdate=!0,$(!0),e===1&&v>1&&(n(),Ie("firstTile"))}function Qi(C=!1){n(),Ge(),document.body.dataset.ready="1",$(),Ie("drawn",{buildings:ht,...C?{partial:!0}:{}})}function $i(){if(Ce||!ye)return;let C=Math.max(r.position.distanceTo(h.target),Math.min(1680,ye/r.aspect));Mt(C),r.position.sub(h.target).setLength(C).add(h.target),h.update()}function Br(){let C=l.children.filter(J=>J.userData.feature);if(!Ee&&!kt&&e===0&&C.length===1){let J=C[0];if(ve&&lt?.model===J.userData.feature.model){ye={kanazawa:165,kasai:177,station:532,sensoji:87,osaka:80}[J.userData.feature.model]||0,$i();let ft=$n(lt.model);if(ft?.sidewalk&&!Ce){let F=Pc(J.geometry,ft.sidewalk),ot=Xr(ft,innerWidth,innerHeight,Dt,r.fov,!0);r.position.sub(h.target).setLength(ot),h.target.set(J.position.x,lt.height*.5,J.position.z),h.cursor.copy(h.target),r.position.add(h.target),Mt(ot),h.update();let Pt=Mc(s,J,ot,[y,x]);Ee=()=>{Pt(),F()}}else Ee=Mc(s,J,r.position.distanceTo(h.target),[y,x]);Te.shadowMap.needsUpdate=!0}}let Q=!!Ee&&e===0&&navigator.onLine===!1;if(n(Q),!ve){Ie("firstTile"),$(!0);return}document.body.dataset.ready="1",Ie("drawn",{buildings:ht,partial:!0,displayOnly:Q}),$(!0)}function zr(){f.className="",f.style.pointerEvents="none",nt(),f.textContent=tn("Drawing the neighbourhood\u2026","\u6B63\u5728\u7ED8\u5236\u8857\u533A\u2026");let C=T;st=setTimeout(()=>{C===T&&!ie&&!xe&&Sn(tn("Still loading this place\u2026","\u4ECD\u5728\u52A0\u8F7D\u6B64\u5904\u8857\u533A\u2026"))},4600)}function ts(){clearTimeout(st),f.removeAttribute("style"),f.className="",f.textContent=""}function Sn(C){let Q=T;f.className="fail",f.style.cssText="padding:0 7px 0 14px;min-height:44px;display:flex;align-items:center",nt(),f.textContent=C;let J=document.createElement("button");J.style.cssText="min-height:44px;min-width:44px;margin-left:4px;max-width:52%;overflow-wrap:anywhere",C||(f.style.padding="0 10px",J.style.maxWidth="100%",J.style.marginLeft="0"),J.textContent=tn("Retry","\u91CD\u8BD5"),J.onclick=()=>{Q===T&&f.contains(J)&&pi(lt,!0)},f.append(J)}function di(){if(!xe){if(v=0,clearTimeout(it),Zt?.abort(),Wt?.terminate(),Wt=null,ie){ts(),Qi(!0),ht||Sn("");return}xe=!0,Pi=null,clearTimeout(st),Sn(tn("Street detail unavailable.","\u6682\u65F6\u65E0\u6CD5\u52A0\u8F7D\u5468\u8FB9\u5730\u56FE")),(rt||e)&&Br()}}let Pi,Ws;async function es(C,Q,J,ft){try{Wt=new Worker("street-worker-55e7c65bf2.js"),Wt.onerror=()=>{C===T&&!J.aborted&&di()};let F=Date.now()-Ws,ot=navigator.onLine!==!1,Pt=ot&&(ft||F>=3600*1e3||F<0);if(!Pi||Pt){{let Gt=window.__journeyIndex;delete window.__journeyIndex;let At;if(Gt&&!ft&&ot&&Date.now()-Gt.at<14500&&Date.now()>=Gt.at){J.addEventListener("abort",Gt.stop,{once:!0});try{At=await Gt.result}finally{J.removeEventListener("abort",Gt.stop)}}else Gt?.stop(),At=(await(await Xt("https://tiles.openfreemap.org/planet",J,ot?"no-cache":"default","high")).json()).tiles[0];if(typeof At!="string"||!/^https:\/\/tiles\.openfreemap\.org\/planet\/[A-Za-z0-9_-]+\/\{z\}\/\{x\}\/\{y\}\.pbf$/.test(At))throw Error("source");if(C!==T||J.aborted)return;Pi=At}Ws=Date.now()}if(C!==T||J.aborted)return;let ue=16384,ae=(ct.lon+180)/360*ue,zt=(1-Math.asinh(Math.tan(ct.lat*Ji))/Or)*ue/2,ne=4007501669e-2/ue*Math.cos(ct.lat*Ji),te=[];for(let Gt=Math.floor(ae)-1;Gt<=Math.floor(ae)+1;Gt++)for(let At=Math.floor(zt)-1;At<=Math.floor(zt)+1;At++){let Jt=(Gt-ae)*ne,me=(At-zt)*ne,oe=Math.hypot(Math.max(0,Jt,-Jt-ne),Math.max(0,me,-me-ne));oe<930&&At>=0&&At<ue&&te.push({i:(Gt+ue)%ue,j:At,dx:Jt,dz:me,dist:oe,primary:Gt===Math.floor(ae)&&At===Math.floor(zt)})}_t=te.sort((Gt,At)=>Gt.dist-At.dist||Number(At.primary)-Number(Gt.primary)).slice(0,on?2:4),v=_t.length;let Vt=0,Qt=(Gt=!1)=>{C!==T||xe||J.aborted||(Gt&&v>1&&(clearTimeout(st),Sn(tn("Street detail unavailable.","\u6682\u65F6\u65E0\u6CD5\u52A0\u8F7D\u5468\u8FB9\u5730\u56FE"))),--v||(clearTimeout(it),Wt?.terminate(),Wt=null,ie?Qi(Vt!==_t.length):di()))};Wt.onmessage=({data:Gt})=>{Gt.key?.batch!==T||xe||J.aborted||(!Gt.error&&(Gt.idx.length||Gt.trees.length||Gt.cars.length||Gt.lights?.length||Gt.poi.length)&&(Vn(Gt),Vt++,Gt.key.primary&&(ie=!0,ts(),v>1&&Ge())),Qt(Gt.key.primary&&!ie))};for(let{i:Gt,j:At,dx:Jt,dz:me,primary:oe}of _t)Xt(Pi.replace("{z}",14).replace("{x}",Gt).replace("{y}",At),J,Pt?"no-cache":"default",oe?"high":"auto").then(He=>He.arrayBuffer()).then(async He=>{if(C!==T||!Wt||J.aborted)return;let Gr=He.byteLength&&Q?await Q.mask():[];C===T&&Wt&&!J.aborted&&Wt.postMessage({buffer:He,key:{batch:C,primary:oe},dx:Jt,dz:me,size:ne,models:Gr,low:on,tileX:Gt,tileY:At},[He])}).catch(()=>Qt(oe))}catch{C===T&&di()}}function pi(C,Q=!1){if(!C||!Number.isFinite(C.lon)||!Number.isFinite(C.lat))return;let J=!Q&&!kt&&navigator.onLine===!1&&ie&&!v&&C.lat===ct?.lat&&C.lon===ct.lon;J?(Ct(),An()):(pt(),Zt=new AbortController,delete document.body.dataset.ready);let ft=T,F=Zt.signal;ct=C,Ce=!1,Bt=111319.49*Math.cos(ct.lat*Ji),lt={...C,framed:!1};let[ot,Pt]=gt(ks),ue=Math.hypot(ot,Pt)<ks.radius&&Dc(C),ae=Wx.filter(oe=>oe.model&&Math.hypot(...gt(oe))<(oe.model===an.id?625:770)),zt=J&&!ve?null:ue?{...ks,name:Rn==="ja"?"\u845B\u897F\u81E8\u6D77\u6C34\u65CF\u5712":Rn==="zh-Hant"?"\u845B\u897F\u81E8\u6D77\u6C34\u65CF\u9928":qo?"\u845B\u897F\u4E34\u6D77\u6C34\u65CF\u9986":"Tokyo Sea Life Park",type:tn("Landmark","\u5730\u6807")}:ae.find(oe=>Lc(C,oe,Vs[oe.id],gt)),ne=ae.filter(oe=>oe===zt||!Nc(oe,gt));if(!zt&&!C.fit&&(lt.address=!0,delete lt.model,delete lt.height,delete lt.radius),ue&&!J){ve=!0;let oe=ef(V,O,w,p,U);oe.position.set(ot,0,Pt),oe.userData.feature={...zt,lat:C.lat,lon:C.lon},rt=!0,Te.shadowMap.needsUpdate=!0}zt&&(lt={...zt,...lt,height:zt.height});let te=$n(zt?.model);R.value=te?.sidewalk?.49:te?.178:0,te&&(lt.address=!1,lt.model=zt.model,h.minDistance=Math.min(55,Math.max(3.25,zt.height*.85))),C.id?.startsWith("p:")&&(lt={...lt,id:C.id.slice(2),kind:"trip"});let Vt=zt?.height||0;H.value=ne.some(oe=>oe.model==="paris")?1:0,b(te?.sidewalk?47:Vt>400?525:Vt>145?430:Vt>70?315:236),s.fog.density=on?.00104:88e-5;let Qt=Math.max(.49,(innerHeight-Dt.top-Dt.bottom)/innerHeight);de=te?te.azimuth:zt?.model===an.id?an.azimuth:ue?-2.19:zt?.model==="empire"?-1.06:zt?.model==="sapporotower"?-.75:zt?.model==="station"?-1.92:zt?.model==="shibuya"?-1.18:zt?.model==="sensoji"?.68:.47;let Gt=te?Xr(te,innerWidth,innerHeight,Dt,r.fov):zt?.model===an.id?yc(innerWidth,innerHeight,Dt,r.fov):ue?St():zt?.model==="station"?Math.min(855,Math.max(390,295/Qt,406/r.aspect)):zt?.model==="sensoji"?Math.max(210,155/Qt):Vt?Cn(Vt*1.91/Qt,Vt<110?Math.min(238,149/Qt):218,1830):Cn((C.span||.44)*1140,260,640),At=te?te.elevation:zt?.model===an.id?an.elevation:ue?.52:zt?.model==="station"?.77:zt?.model==="shibuya"?.67:Vt>380?.6:Vt>110?.555:Vt?.59:C.address?.53:.76;Mt(Gt),W=!1,Y=0;let[Jt,me]=zt&&(te||!C.address)?gt(zt):[0,0];if(te?.sidewalk&&(Jt+=Math.sin(te.yaw)*te.sidewalk,me+=Math.cos(te.yaw)*te.sidewalk),h.cursor.set(Jt,Vt*.5,me),h.target.set(Jt,Vt*.5,me),r.position.set(Jt+Gt*Math.sin(de)*Math.cos(At),h.target.y+Gt*Math.sin(At),me+Gt*Math.cos(de)*Math.cos(At)),h.update(),$(!0),J||ts(),Math.abs(C.lat)>85.05){f.textContent=tn("Street coverage ends at 85\xB0","\u6B64\u7EAC\u5EA6\u6682\u65E0\u8857\u533A\u6570\u636E");return}if(J)return Qi(e!==_t.length);zr(),it=setTimeout(()=>{ft===T&&di()},14500),(ne.length||ue)&&(Ft=new AbortController,Ne=uf(ne,(oe,He)=>re(oe,ft,He),ue?[zt]:[],gt,Ft)),es(ft,Ne,F,Q)}function ns(){Ce=!0;let C=Cn(r.position.distanceTo(h.target),380,840);h.cursor.set(0,0,0),h.target.set(0,0,0),r.position.set(0,C,C*.24),h.update(),$(!0)}let bn=!1,Re=null,is=0,ss=0,kr=0,rs=C=>parent.__tripMap?.inJapanShare?.(C.lat,C.lon);function Vr(){let C=Re?.map;if(!C)return;let Q=Math.min(1,innerHeight*.68/Math.max(1,Dt.top+Dt.bottom),innerWidth*.65/Math.max(1,Dt.left+Dt.right));C.setPadding(Object.fromEntries(Object.entries(Dt).map(([J,ft])=>[J,ft*Q])))}function An(C=!1){let Q=Re;Q&&(Re=null,W=!1,clearTimeout(ss),Q.view.destroy(),Q.layer.remove(),delete document.body.dataset.area,Ie("district",{on:!1}),Te.domElement.inert=!1,u.inert=!1,f.inert=!1,C&&(r.position.sub(h.target).setLength(Math.min(Q.initial,j*.82)).add(h.target),h.update(),$(!0)))}function M(C){return Re?Re.shown?(Re.view.zoom(C),!0):(C>0?An(!0):Re.pending=Math.max(-2,(Re.pending||0)-1),!0):!1}function D(C){if(Re||performance.now()<kr||navigator.onLine===!1||!rs(lt))return;rs(C)||(C={...lt,az:C.az});let Q=document.createElement("div");Q.style.cssText="position:fixed;inset:0;z-index:3;visibility:hidden;background:#eeeae5",document.body.append(Q);let J=Re={layer:Q,initial:r.position.distanceTo(h.target)},ft=()=>{J===Re&&(An(),kr=performance.now()+1800,Ie("districtMessage",{message:tn("Street detail unavailable.","\u6682\u65F6\u65E0\u6CD5\u52A0\u8F7D\u5468\u8FB9\u5730\u56FE")}))};J.view=Wu(Q,{regional:!0,zh:qo,lang:Rn,pinName:tn("Dropped pin","\u5730\u56FE\u6807\u8BB0"),origin:lt,center:C,zoom:14.3,bearing:-C.az/Ji,onRegionalMap:F=>{if(Re!==J)return;J.map=F,Vr();let ot=()=>{if(Re!==J||!J.shown)return;let{lat:Pt,lng:ue}=F.getCenter().wrap(),ae=4007501669e-2*Math.cos(Pt*Ji)/(512*2**F.getZoom()),zt=[1,2,5,10,20,50,100,200,500,1e3,2e3,5e3,1e4,2e4,5e4,1e5,2e5,5e5,1e6].filter(ne=>ne<=ae*88).pop()||1;Ie("view",{lat:Pt,lon:ue,span:ae*innerWidth/1e3,scalePx:zt/ae,scale:zt>=1e3?zt/1e3+" km":zt+" m",az:-F.getBearing()*Ji})};J.measure=ot,F.on("moveend",ot)},ready:()=>{J===Re&&(clearTimeout(ss),J.shown=!0,Q.style.visibility="visible",Te.domElement.inert=!0,u.inert=!0,f.inert=!0,document.body.dataset.area="region",Ie("district",{on:!0}),Ie("firstTile"),J.measure?.(),J.pending&&J.view.zoom(J.pending))},error:ft,onUnavailable:ft,select:F=>{if(J===Re){if(!rs(F)){J.view.set(J.pin||lt);return}J.pin=F,Ie("pick",{name:F.n,lat:F.lat,lon:F.lon,type:tn("Place","\u5730\u70B9")})}},onDetail:F=>{if(J!==Re)return;let ot=Math.hypot(...gt(F)),Pt=J.pin&&Math.hypot((F.lon-J.pin.lon)*Bt,(F.lat-J.pin.lat)*111319.49)<2e3;if(!rs(F)||ot>5e4&&!Pt)return Ie("districtMessage",{message:tn("Tap the ground to place your pin.","\u8BF7\u8F7B\u70B9\u5730\u9762\u653E\u7F6E\u6807\u8BB0\u3002")}),!1;An(ot<25),ot>=25&&pi({...F,name:"",address:!0,span:.34})}}),J.view.setTime(is),Q.addEventListener("pointerdown",()=>Ie("touch"),{passive:!0}),Q.addEventListener("wheel",()=>Ie("mapInteraction"),{passive:!0}),ss=setTimeout(()=>{Re===J&&!J.shown&&Ie("districtMessage",{message:tn("Drawing the neighbourhood\u2026","\u6B63\u5728\u7ED8\u5236\u8857\u533A\u2026")})},550)}let j=780,W=!1,Y=0;function Mt(C){let Q=lt?.address&&C>1550;j=Cn(C*1.28,780,Q?Math.max(1740,C*1.12):1740);let J=on?725:Math.min(850,1230/Math.max(1,r.aspect));h.maxDistance=bn?Math.min(2400,Math.max(j,C*1.38)):Math.min(Q?Math.max(1870,j):1870,Math.max(C+5,Qn.has("tour")?j:J))}function Ut(){if(!(!(bn||Qn.has("tour"))||!ct||dt||kt||W)&&!(r.position.distanceTo(h.target)<j-.05)){if(bn){D({...P(h.target.x,h.target.z),az:h.getAzimuthalAngle()});return}W=!0,Ie("overview",{...P(h.target.x,h.target.z),az:h.getAzimuthalAngle()})}}function bt(C){Ie("mapInteraction"),Ce=!0,!M(C)&&(r.position.sub(h.target).multiplyScalar(C>0?.72:1.4).add(h.target),h.update(),$(!0),C<0&&Ut())}h.addEventListener("start",()=>{Ce=!0,Y=r.position.distanceTo(h.target)}),h.addEventListener("end",()=>{Y=0}),h.addEventListener("change",()=>{if(Y&&!Re?.shown){let C=r.position.distanceTo(h.target);C>Y+.1?Ut():C<Y-.1&&Re&&An(),Y=C}$(!0)});let Tt,Nt=Te.domElement;Nt.addEventListener("wheel",C=>{Ie("mapInteraction"),C.deltaY>0&&Ut()},{passive:!0});let qt=null,le=C=>C.target.closest?.("#pins button");function Ct(){Tt=null,qt&&(qt.cancel=!0)}document.addEventListener("pointerdown",C=>{if(C.pointerType!=="touch"){qt=null;return}if(!C.isPrimary){Ct();return}let Q=le(C);qt=Q||C.target===Nt?{pin:Q,id:Q?._placeId,name:Q?.textContent,x:C.clientX,y:C.clientY}:null},!0);let he=C=>{qt&&Math.hypot(C.clientX-qt.x,C.clientY-qt.y)>7&&Ct()};document.addEventListener("pointermove",he,!0),document.addEventListener("pointerup",C=>{if(he(C),!qt||qt.cancel)return;let Q=document.elementFromPoint(C.clientX,C.clientY);Q!==Nt&&!u.contains(Q)&&Ct()},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&Ct()}),document.addEventListener("freeze",Ct),addEventListener("pagehide",Ct),document.addEventListener("pointercancel",Ct,!0),document.addEventListener("contextmenu",Ct,!0),document.addEventListener("click",C=>{if(!qt||!C.detail)return;let{pin:Q,id:J,name:ft,cancel:F}=qt;qt=null;let ot=!F&&!dt&&!Re&&!kt&&Q&&J===Q._placeId&&ft===Q.textContent&&(C.target===Nt||le(C))&&u.contains(Q)&&Q.getClientRects().length&&getComputedStyle(Q).visibility==="visible";ot&&Q===le(C)||(C.preventDefault(),C.stopPropagation(),ot&&Q.click())},!0),Nt.addEventListener("pointerdown",C=>{Tt=C.isPrimary?[C.clientX,C.clientY]:null,Ie("touch")}),Nt.addEventListener("pointercancel",()=>{Tt=null}),Nt.addEventListener("pointermove",C=>{Tt&&Math.hypot(C.clientX-Tt[0],C.clientY-Tt[1])>7&&(Tt=null)}),document.addEventListener("pointerup",C=>{let Q=Tt;if(Tt=null,!Q||dt||Re||Math.hypot(C.clientX-Q[0],C.clientY-Q[1])>7||!ct)return;let J=new Ps;J.setFromCamera({x:C.clientX/innerWidth*2-1,y:1-C.clientY/innerHeight*2},r);let ft=J.intersectObjects(l.children.filter(ot=>!ot.isInstancedMesh),!1)[0];if(Ee&&!ft)return;let F=ft?.point||J.ray.intersectPlane(new ln(Gs(0,1,0),0),Gs());if(F&&Math.hypot(F.x,F.z)<1200){let ot=ft?.object.userData.feature,Pt=ot||P(F.x,F.z);if(ot&&!kt&&Ki){Ie("pick",lt?.kind==="trip"&&lt?.model===ot.model?lt:ot);return}Ie("tap",{lat:Pt.lat,lon:Pt.lon})}else if((kt||!Ki||Qn.has("tour"))&&(ns(),!f.textContent)){f.className="fail",f.textContent=tn("Tap the ground to place your pin.","\u8BF7\u8F7B\u70B9\u5730\u9762\u653E\u7F6E\u6807\u8BB0\u3002");let ot=T;setTimeout(()=>{ot===T&&!f.querySelector("button")&&(f.textContent="")},2100)}}),addEventListener("keydown",C=>{C.key==="Escape"?Re?An(!0):Ie("esc"):!Re?.shown&&["=","+","-"].includes(C.key)&&bt(C.key==="-"?-1:1)}),addEventListener("message",C=>{let Q=C.data;if(!(C.source!==parent||C.origin!==location.origin||Q?.tk!==1))switch(Q.t){case"go":pi(Number.isFinite(Q.lat)?Q:ji.find(J=>J.id===Q.id)||ji.find(J=>J.id===Ki)||ji[0]);break;case"districtBack":An(!0);break;case"creditHost":bn=!!Q.jp&&!!Ki&&!Qn.has("tour"),t=!0,i.hide();break;case"pause":Q.on&&Ct(),dt=Q.on,dt||(W=!1,$());break;case"show":Ot=!!Q.k.names,Q.k.trip===void 0&&(pe=Ot),$();break;case"places":Lt=Q.list,$();break;case"plan":Ct(),ns();break;case"draft":{Ct(),Number.isFinite(Q.lat)&&(An(),se());let J=kt;kt=Number.isFinite(Q.lat)?Q:null,kt&&(!ct||Q.fly&&Math.hypot(...gt(kt))>350)&&pi({...kt,span:.32}),kt&&!J&&Ki&&ns(),$();break}case"sel":mt=Q.id,$();break;case"insets":Dt=Q.k,xt();break;case"avoid":Array.isArray(Q.rects)&&Q.rects.length<=8&&Q.rects.every(J=>Array.isArray(J)&&J.length===4&&J.every(Number.isFinite))&&(wt=Q.rects,$());break;case"zoom":bt(Q.k);break;case"north":{if(Re?.map){Re.map.resetNorth();break}let J=r.position.sub(h.target);J.set(0,J.y,Math.hypot(J.x,J.z)).add(h.target),h.update(),Ie("north",{to:0});break}case"light":yt(Q.k);break}}),addEventListener("resize",xt),document.addEventListener("visibilitychange",()=>$()),addEventListener("pagehide",C=>{C.persisted||(It=!0,i.destroy(),pt(),h.dispose(),L?.dispose(),A.dispose(),S.dispose(),p.dispose(),k.dispose(),tt.dispose(),et.dispose(),q.dispose(),Te.dispose(),Te.forceContextLoss())}),Nt.addEventListener("webglcontextlost",()=>{It||Ie("error")}),window.placesInView=C=>{if(It||!ct||typeof C!="string"||C.length>96)return[];let Q=F=>String(F||"").normalize("NFKD").toLowerCase().replace(/[\p{Mark}\s’'.,-]+/gu,""),J=Q(C);if(J.length<2)return[];let ft=[];for(let F of X)if([F.name,F.en,F.zh,F.ja].some(ot=>Q(ot).includes(J))&&!(!F.name||ft.some(ot=>ot.n===F.name&&Math.abs(ot.lat-F.lat)+Math.abs(ot.lon-F.lon)<3e-4))&&(ft.push({n:F.name,lat:F.lat,lon:F.lon,exact:!1,detail:F.ja!==F.name?F.ja:""}),ft.length===16))break;return ft},window.cityStats=()=>({display:!!Ee,frameModel:lt?.model||null,aimOffset:Math.hypot(h.target.x,h.target.z),appliedTiles:e,buildings:ht,landmark:rt,focusTile:ie,focusModel:ve,missingTiles:xe,models:{...Ne?.status},tiles:_t?.length||0,remaining:v,triangles:Te.info.render.triangles,draws:Te.info.render.calls,geometries:Te.info.memory.geometries,heap:performance.memory?.usedJSHeapSize,ready:document.body.dataset.ready==="1"}),yt({hour:16,alt:.42,night:0}),xt(),Ie("ready",{featured:Xx,towns:[]}),parent===self&&pi(ji.find(C=>C.id===Ki)||ji[0])}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
