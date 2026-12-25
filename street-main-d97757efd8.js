(()=>{var Oe={empire:"landmark-empire-484c60a4fb.bin",hakodate:"landmark-hakodate-dcf7ee0111.bin",hiroshima:"landmark-hiroshima-d45344df1f.bin",ishigaki:"landmark-ishigaki-998d39d100.bin",kagoshima:"landmark-kagoshima-cc985063a9.bin",kanazawa:"landmark-kanazawa-c244206465.bin",kyoto:"landmark-kyoto-1be4e3c210.bin",nagoya:"landmark-nagoya-21f68d3970.bin",naha:"landmark-naha-63826fd291.bin",nara:"landmark-nara-44313cde6c.bin",osaka:"landmark-osaka-2d80ab762c.bin",paris:"landmark-paris-5b21dd3dab.bin",sapporotower:"landmark-sapporotower-b365bfe2f2.bin",sensoji:"landmark-sensoji-e3c924394a.bin",shibuya:"landmark-shibuya-fbdc6a9327.bin",sky:"landmark-sky-84295dc0c0.bin",station:"landmark-station-0a1dd2e9fa.bin",toronto:"landmark-toronto-e9a59d7764.bin",tower:"landmark-tower-459255b017.bin"};var Uc={hakodate:{lat:41.7738192,lon:140.726406,yaw:1.047,azimuth:1.46,elevation:.49,half:[53,10,24],shells:[[-89,-43,42,47],[-8,0,12,22]]},nagoya:{lat:35.170891,lon:136.8828957,yaw:.401,azimuth:1.88,elevation:.54,half:[36,123,78],shells:[[-60,-79,59,83],[-53,-79,11,-11],[-10,24,32,83]]},hiroshima:{lat:34.3954686,lon:132.4535249,yaw:.14,azimuth:-1.71,elevation:.53,half:[21,13,24]},kagoshima:{lat:31.5844222,lon:130.5426134,yaw:-.157,azimuth:1.23,elevation:.48,half:[33,46,89],shells:[[-40,-92,43,95]]},naha:{lat:26.2137022,lon:127.680645,yaw:.39,azimuth:-.42,elevation:.26,half:[1.4,1.4,10.3],portrait:[1.17,1.48,1.22],display:[1.32,1.6,2.89],sidewalk:9.2,shells:[]},ishigaki:{lat:24.3371922,lon:124.1554831,yaw:.134,azimuth:.5,elevation:.56,half:[68,5,30],shells:[[-69,-29,69,30],[-17,-32,18,-17]]}};function li(i){return Object.hasOwn(Uc,i)?Uc[i]:null}function Fc(i){let t=li(i.model);return t?{...i,lat:t.lat,lon:t.lon,pin:i}:i}function Oc(i,t,e){let n=Math.cos(i.yaw),s=Math.sin(i.yaw);return Math.abs(t*n-e*s)<i.half[0]+3&&Math.abs(t*s+e*n)<i.half[2]+3}function Qr(i,t,e,n,s,r=!1){let a=Math.tan(s*Math.PI/360)/e,o=Math.max(96,t-n.left-n.right)*.87*a,l=Math.max(96,e-n.top-n.bottom)*.81*a,c=i.azimuth-i.yaw,h=Math.sin(c),f=Math.cos(c),u=Math.sin(i.elevation),d=Math.cos(i.elevation),[g,y,m]=(r?i.display:i.portrait)||i.half,p=0;for(let M of[-g,g])for(let b of[-m,m])for(let A of[-y,y]){let S=M*h+b*f;p=Math.max(p,S*d+A*u+Math.max(Math.abs(M*f-b*h)/o,Math.abs(A*d-S*u)/l))}return p}function Bc(i,t){let e=i.attributes.position;function n(s){for(let r=0;r<e.count;r++)e.setZ(r,e.getZ(r)+Math.sign(e.getZ(r))*s);e.needsUpdate=!0,i.computeBoundingBox(),i.computeBoundingSphere()}return n(1.35-t),()=>n(t-1.35)}var zc={Landmark:["\u5730\u6A19","\u30E9\u30F3\u30C9\u30DE\u30FC\u30AF","\uBA85\uC18C","Site","Monumento","Wahrzeichen","Ponto tur\xEDstico"],"This device cannot open 3D.":["\u6B64\u88DD\u7F6E\u7121\u6CD5\u986F\u793A 3D\u3002","\u3053\u306E\u7AEF\u672B\u3067\u306F3D\u8868\u793A\u304C\u3067\u304D\u307E\u305B\u3093\u3002","\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D\uB97C \uD45C\uC2DC\uD560 \uC218 \uC5C6\uC5B4\uC694.","Cet appareil ne peut pas afficher la 3D.","Este dispositivo no admite 3D.","Dieses Ger\xE4t unterst\xFCtzt keine 3D-Ansicht.","Este dispositivo n\xE3o exibe imagens em 3D."],"Drag to orbit. Pinch or scroll to zoom.":["\u62D6\u66F3\u65CB\u8F49\uFF0C\u96D9\u6307\u6216\u6EFE\u8F2A\u7E2E\u653E\u3002","\u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u3001\u30D4\u30F3\u30C1\u304B\u30B9\u30AF\u30ED\u30FC\u30EB\u3067\u62E1\u5927\u30FB\u7E2E\u5C0F\u3002","\uB4DC\uB798\uADF8\uD574 \uD68C\uC804\uD558\uACE0 \uB450 \uC190\uAC00\uB77D\uC774\uB098 \uD720\uB85C \uD655\uB300\xB7\uCD95\uC18C\uD558\uC138\uC694.","Glissez pour pivoter. Pincez ou utilisez la molette pour zoomer.","Arrastra para girar. Usa dos dedos o la rueda para acercar o alejar.","Zum Drehen ziehen, zum Zoomen zwei Finger oder Mausrad verwenden.","Arraste para girar. Use dois dedos ou a roda do mouse para ajustar o zoom."],Place:["\u5730\u9EDE","\u5834\u6240","\uC7A5\uC18C","Lieu","Lugar","Ort","Lugar"],"Street detail unavailable.":["\u66AB\u6642\u7121\u6CD5\u8F09\u5165\u5468\u908A\u5730\u5716","\u5468\u8FBA\u5730\u56F3\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093","\uAC70\uB9AC \uC9C0\uB3C4\uB97C \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC5B4\uC694","Plan indisponible","Mapa no disponible","Stra\xDFenkarte nicht verf\xFCgbar","Mapa indispon\xEDvel"],"Still loading this place\u2026":["\u4ECD\u5728\u8F09\u5165\u6B64\u8655\u8857\u5340\u2026","\u5468\u8FBA\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026","\uC8FC\uBCC0\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\u2026","Chargement en cours\u2026","Cargando la zona\u2026","Ladevorgang dauert an\u2026","Carregando a \xE1rea\u2026"],Retry:["\u91CD\u8A66","\u518D\u8A66\u884C","\uB2E4\uC2DC \uC2DC\uB3C4","R\xE9essayer","Reintentar","Erneut versuchen","Tentar novamente"],"Drawing the neighbourhood\u2026":["\u6B63\u5728\u7E6A\u88FD\u8857\u5340\u2026","\u8857\u4E26\u307F\u3092\u63CF\u753B\u4E2D\u2026","\uAC70\uB9AC \uADF8\uB9AC\uB294 \uC911\u2026","Affichage du quartier\u2026","Dibujando el barrio\u2026","Viertel wird dargestellt\u2026","Desenhando o bairro\u2026"],"Street coverage ends at 85\xB0":["\u8857\u5340\u8CC7\u6599\u50C5\u6DB5\u84CB\u5357\u5317\u7DEF 85\xB0 \u4EE5\u5167","\u7DEF\u5EA685\xB0\u3092\u8D85\u3048\u308B\u5730\u57DF\u306F\u5BFE\u8C61\u5916\u3067\u3059","\uC704\uB3C4 85\xB0\uAE4C\uC9C0\uB9CC \uC9C0\uC6D0\uD569\uB2C8\uB2E4","Couverture limit\xE9e \xE0 85\xB0 de latitude","Cobertura hasta los 85\xB0 de latitud","Abdeckung bis 85\xB0 Breite","Cobertura at\xE9 85\xB0 de latitude"],"Tap the ground to place your pin.":["\u8F15\u89F8\u5730\u9762\u653E\u7F6E\u6A19\u8A18\u3002","\u5730\u9762\u3092\u30BF\u30C3\u30D7\u3057\u3066\u30D4\u30F3\u3092\u7F6E\u304D\u307E\u3059\u3002","\uC9C0\uBA74\uC744 \uB20C\uB7EC \uD540\uC744 \uB193\uC73C\uC138\uC694.","Touchez le sol pour placer un rep\xE8re.","Toca el suelo para colocar un marcador.","Tippe auf den Boden, um einen Punkt zu setzen.","Toque no ch\xE3o para marcar um ponto."],"Dropped pin":["\u5DF2\u6A19\u8A18\u7684\u4F4D\u7F6E","\u6307\u5B9A\u5730\u70B9","\uC9C0\uC815\uD55C \uC704\uCE58","Rep\xE8re plac\xE9","Punto marcado","Markierter Ort","Local marcado"],"City view":["\u57CE\u5E02\u666F\u89C0","\u8857\u4E26\u307F","\uB3C4\uC2DC \uC804\uACBD","Vue de la ville","Vista de la ciudad","Stadtansicht","Vista da cidade"]},Tf={tokyo:["\u6771\u4EAC\u5854","\u6771\u4EAC\u30BF\u30EF\u30FC","\uB3C4\uCFC4 \uD0C0\uC6CC","Tour de Tokyo","Torre de Tokio","Tokyo Tower","Torre de T\xF3quio"],sky:["\u6771\u4EAC\u6674\u7A7A\u5854","\u6771\u4EAC\u30B9\u30AB\u30A4\u30C4\u30EA\u30FC","\uB3C4\uCFC4 \uC2A4\uCE74\uC774\uD2B8\uB9AC"],osaka:["\u5927\u962A\u57CE","\u5927\u962A\u57CE","\uC624\uC0AC\uCE74\uC131","Ch\xE2teau d\u2019Osaka","Castillo de Osaka","Burg Osaka","Castelo de Osaka"],kyoto:["\u6771\u5BFA\u4E94\u91CD\u5854","\u6771\u5BFA\u4E94\u91CD\u5854","\uB3C4\uC9C0 \uC624\uCE35\uD0D1","Pagode du T\u014D-ji","Pagoda de T\u014D-ji","Pagode des T\u014D-ji","Pagode de T\u014D-ji"],nara:["\u8208\u798F\u5BFA","\u8208\u798F\u5BFA","\uACE0\uD6C4\uCFE0\uC9C0"],kanazawa:["\u91D1\u6FA4\u57CE","\u91D1\u6CA2\u57CE","\uAC00\uB098\uC790\uC640\uC131","Ch\xE2teau de Kanazawa","Castillo de Kanazawa","Burg Kanazawa","Castelo de Kanazawa"],fujikawaguchiko:["\u6CB3\u53E3\u6E56\u7AD9","\u6CB3\u53E3\u6E56\u99C5","\uAC00\uC640\uAD6C\uCE58\uCF54\uC5ED","Gare de Kawaguchiko","Estaci\xF3n de Kawaguchiko","Bahnhof Kawaguchiko","Esta\xE7\xE3o de Kawaguchiko"],fukuoka:["\u535A\u591A\u7AD9","\u535A\u591A\u99C5","\uD558\uCE74\uD0C0\uC5ED","Gare de Hakata","Estaci\xF3n de Hakata","Bahnhof Hakata","Esta\xE7\xE3o de Hakata"],sapporo:["\u672D\u5E4C\u96FB\u8996\u5854","\u3055\u3063\u307D\u308D\u30C6\u30EC\u30D3\u5854","\uC0BF\uD3EC\uB85C TV \uD0C0\uC6CC","Tour TV de Sapporo","Torre de TV de Sapporo","Fernsehturm Sapporo","Torre de TV de Sapporo"],sendai:["\u4ED9\u53F0\u7AD9","\u4ED9\u53F0\u99C5","\uC13C\uB2E4\uC774\uC5ED","Gare de Sendai","Estaci\xF3n de Sendai","Bahnhof Sendai","Esta\xE7\xE3o de Sendai"],hakodate:["\u51FD\u9928\u7AD9","\u51FD\u9928\u99C5","\uD558\uCF54\uB2E4\uD14C\uC5ED","Gare de Hakodate","Estaci\xF3n de Hakodate","Bahnhof Hakodate","Esta\xE7\xE3o de Hakodate"],nagoya:["\u540D\u53E4\u5C4B\u7AD9","\u540D\u53E4\u5C4B\u99C5","\uB098\uACE0\uC57C\uC5ED","Gare de Nagoya","Estaci\xF3n de Nagoya","Bahnhof Nagoya","Esta\xE7\xE3o de Nagoya"],hiroshima:["\u548C\u5E73\u7D00\u5FF5\u516C\u5712","\u5E73\u548C\u8A18\u5FF5\u516C\u5712","\uD3C9\uD654\uAE30\uB150\uACF5\uC6D0","Parc du M\xE9morial de la Paix de Hiroshima","Parque Memorial de la Paz de Hiroshima","Friedenspark Hiroshima","Parque Memorial da Paz de Hiroshima"],kagoshima:["\u9E7F\u5152\u5CF6\u4E2D\u592E\u7AD9","\u9E7F\u5150\u5CF6\u4E2D\u592E\u99C5","\uAC00\uACE0\uC2DC\uB9C8\uCD94\uC624\uC5ED"],naha:["\u570B\u969B\u901A","\u56FD\u969B\u901A\u308A","\uAD6D\uC81C\uAC70\uB9AC"],ishigaki:["\u77F3\u57A3\u6E2F","\u77F3\u57A3\u6E2F","\uC774\uC2DC\uAC00\uD0A4\uD56D","Port d\u2019Ishigaki","Puerto de Ishigaki","Hafen Ishigaki","Porto de Ishigaki"],paris:["\u827E\u83F2\u723E\u9435\u5854","\u30A8\u30C3\u30D5\u30A7\u30EB\u5854","\uC5D0\uD3A0\uD0D1","Tour Eiffel","Torre Eiffel","Eiffelturm","Torre Eiffel"],toronto:["\u52A0\u62FF\u5927\u570B\u5BB6\u96FB\u8996\u5854","CN\u30BF\u30EF\u30FC","CN \uD0C0\uC6CC","Tour CN","Torre CN","CN Tower","Torre CN"],sensoji:["\u6DFA\u8349\u5BFA","\u6D45\u8349\u5BFA","\uC13C\uC18C\uC9C0"],shibuya:["\u6F80\u8C37\u5929\u7A7A","\u6E0B\u8C37\u30B9\u30AB\u30A4","\uC2DC\uBD80\uC57C \uC2A4\uCE74\uC774"],station:["\u6771\u4EAC\u7AD9","\u6771\u4EAC\u99C5","\uB3C4\uCFC4\uC5ED","Gare de Tokyo","Estaci\xF3n de Tokio","Bahnhof Tokio","Esta\xE7\xE3o de T\xF3quio"],empire:["\u5E1D\u570B\u5927\u5EC8","\u30A8\u30F3\u30D1\u30A4\u30A2\u30FB\u30B9\u30C6\u30FC\u30C8\u30FB\u30D3\u30EB","\uC5E0\uD30C\uC774\uC5B4 \uC2A4\uD14C\uC774\uD2B8 \uBE4C\uB529"]};function $r(i,t,e){return e==="zh"?t[4]:Tf[i]?.[["zh-Hant","ja","ko","fr","es","de","pt"].indexOf(e)]||t[3]}var ta=i=>String(i||"").normalize("NFKD").replace(/[\p{M}\s.·・’'’-]/gu,"").toLowerCase();function kc(i,t,e,n){let s=t.pin||t,r=Math.hypot(...n(s));if(t.id==="sensoji"&&t.model==="sensoji"){if(!(r<=2)||i.vicinity||i.excludeModel)return!1;if(i.id===t.id||i.model===t.model)return!0;let o=String(i.name||"").normalize("NFC").trim();return!!o&&[e[3],e[4],"\u6DFA\u8349\u5BFA","\uC13C\uC18C\uC9C0"].includes(o)}if(r>1)return!1;if(i.id===t.id||i.model===t.model)return!0;let a=ta(i.name);return/^[+−-]?\d+(?:\.\d+)?[,; ]\s*[+−-]?\d+(?:\.\d+)?$/.test(i.name)?!0:!!a&&([t.name,e[3],e[4]].some(o=>ta(o)===a)||["zh-Hant","ja","ko","fr","es","de","pt"].some(o=>ta($r(t.id,e,o))===a))}var Vc=i=>i.model==="kasai"||/^(?:tokyosealifepark|kasaiaquarium|葛西(?:臨海|临海)?水族[館馆園园])$/u.test(ta(i.name));function Gc(i,t){let[e,n]=t(i),s=Math.hypot(e,n),r=li(i.model);return r?Oc(r,e,n):i.model==="toronto"?s<18:i.model==="station"?Math.abs(e*.932+n*.362)<28&&Math.abs(n*.932-e*.362)<168:i.model==="empire"?Math.abs(e*.874+n*.486)<69&&Math.abs(n*.874-e*.486)<34:i.model==="kanazawa"?s<88:i.model==="sapporotower"?s<26:s<i.radius+5}var Ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},kn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_h=0,Il=1,yh=2;var Ji=1,Mh=2,Os=3,Ui=0,Je=1,Xe=2,Ki=0,Bs=1,ji=2,Ll=3,Dl=4,Sh=5;var Qi=100,bh=101,Ah=102,wh=103,Th=104,Eh=200,Ch=201,Rh=202,Ph=203,Nl=204,Ul=205,Ih=206,Lh=207,Dh=208,Nh=209,Uh=210,Fh=211,Oh=212,Bh=213,zh=214,Ta=0,Ea=1,Ca=2,Ts=3,Ra=4,Pa=5,Ia=6,La=7,Pr=0,kh=1,Vh=2,ei=0,Fl=1,Ol=2,Bl=3,zl=4,kl=5,Vl=6,Gl=7;var Hl=300,$i=301,zs=302,io=303,so=304,Es=1e3,Kn=1001,Da=1002,an=1003,Gh=1004;var Ir=1005;var Qe=1006,ro=1007;var En=1008;var _n=1009,Wl=1010,Xl=1011,ks=1012,ao=1013,Vn=1014,Ln=1015,Gn=1016,oo=1017,lo=1018,ts=1020,Yl=35902,ql=35899,Zl=1021,Jl=1022,Hn=1023,mi=1026,_i=1027,Fi=1028,co=1029,ni=1030,ho=1031;var uo=1033,Lr=33776,Dr=33777,Nr=33778,Ur=33779,fo=35840,po=35841,mo=35842,go=35843,xo=36196,vo=37492,_o=37496,yo=37488,Mo=37489,Fr=37490,So=37491,bo=37808,Ao=37809,wo=37810,To=37811,Eo=37812,Co=37813,Ro=37814,Po=37815,Io=37816,Lo=37817,Do=37818,No=37819,Uo=37820,Fo=37821,Oo=36492,Bo=36494,zo=36495,ko=36283,Vo=36284,Or=36285,Go=36286;var lr=2300,Na=2301,Aa=2302,Sl=2303,bl=2400,Al=2401,wl=2402;var Hh=3200;var Br=0,Wh=1,yi="",bn="srgb",cr="srgb-linear",hr="linear",Ce="srgb";var wa=7680;var Xh=519,Yh=512,qh=513,Zh=514,Kl=515,Jh=516,Kh=517,jl=518,Ql=519,jh=35044;var $l="300 es",In=2e3,Cs=2001;function Ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qh(){let i=ur("canvas");return i.style.display="block",i}var Hc={},Rs=null;function tc(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function $h(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=$h(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=$h(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function rr(...i){let t=i.join(" ");t in Hc||(Hc[t]=!0,jt(...i))}function tu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var eu={[Ta]:Ta,[Ca]:Ia,[Ra]:Ra,[Ts]:Pa,[Ea]:Ea,[Ia]:Ca,[La]:La,[Pa]:Ts},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wc=1234567,ar=Math.PI/180,Ps=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function ec(i,t){return(i%t+t)%t}function Rf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pf(i,t,e){return i!==t?(e-i)/(t-i):0}function or(i,t,e){return(1-e)*i+e*t}function If(i,t,e,n){return or(i,t,1-Math.exp(-e*n))}function Lf(i,t=1){return t-Math.abs(ec(i,t*2)-t)}function Df(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Uf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ff(i,t){return i+Math.random()*(t-i)}function Of(i){return i*(.5-Math.random())}function Bf(i){i!==void 0&&(Wc=i);let t=Wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zf(i){return i*ar}function kf(i){return i*Ps}function Vf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(i,t){if(t.constructor===Float32Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function iu(i,t){if(t.constructor===Float32Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var es={DEG2RAD:ar,RAD2DEG:Ps,generateUUID:Vs,clamp:fe,euclideanModulo:ec,mapLinear:Rf,inverseLerp:Pf,lerp:or,damp:If,pingpong:Lf,smoothstep:Df,smootherstep:Nf,randInt:Uf,randFloat:Ff,randFloatSpread:Of,seededRandom:Bf,degToRad:zf,radToDeg:kf,isPowerOfTwo:Vf,ceilPowerOfTwo:Gf,floorPowerOfTwo:nc,setQuaternionFromProperEuler:Hf,normalize:iu,denormalize:nu},lc=class lc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lc.prototype.isVector2=!0;var Qt=lc,xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*y;m<0&&(u=-u,d=-d,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+y*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cc=class cc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cc.prototype.isVector3=!0;var V=cc,nl=new V,Xc=new xn,hc=class hc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],M=s[1],b=s[4],A=s[7],S=s[2],E=s[5],x=s[8];return r[0]=a*y+o*M+l*S,r[3]=a*m+o*b+l*E,r[6]=a*p+o*A+l*x,r[1]=c*y+h*M+f*S,r[4]=c*m+h*b+f*E,r[7]=c*p+h*A+f*x,r[2]=u*y+d*M+g*S,r[5]=u*m+d*b+g*E,r[8]=u*p+d*A+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(il.makeScale(t,e)),this}rotate(t){return rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(il.makeRotation(-t)),this}translate(t,e){return rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hc.prototype.isMatrix3=!0;var te=hc,il=new te,Yc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var ve=Wf();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{us===void 0&&(us=ur("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xf=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sl(s[a].image)):r.push(sl(s[a]))}else r=sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Yf=0,rl=new V,vn=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=Qe,a=En,o=Hn,l=_n,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Vs(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Hl;vn.DEFAULT_ANISOTROPY=1;var uc=class uc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,A=(d+1)/2,S=(p+1)/2,E=(h+u)/4,x=(f+y)/4,w=(g+m)/4;return b>A&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=x/n):A>S?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=E/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uc.prototype.isVector4=!0;var Ve=uc,Fa=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fr=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var no=class no{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,y,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new no().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,y=c*f;e[0]=u+y*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,y=c*f;e[0]=u-y*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,y=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,Zf)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Si.crossVectors(n,Mn),Si.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Si.crossVectors(n,Mn)),Si.normalize(),ea.crossVectors(Mn,Si),s[0]=Si.x,s[4]=ea.x,s[8]=Mn.x,s[1]=Si.y,s[5]=ea.y,s[9]=Mn.y,s[2]=Si.z,s[6]=ea.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],M=n[3],b=n[7],A=n[11],S=n[15],E=s[0],x=s[4],w=s[8],F=s[12],I=s[1],D=s[5],H=s[9],J=s[13],R=s[2],O=s[6],U=s[10],B=s[14],q=s[3],z=s[7],Z=s[11],Q=s[15];return r[0]=a*E+o*I+l*R+c*q,r[4]=a*x+o*D+l*O+c*z,r[8]=a*w+o*H+l*U+c*Z,r[12]=a*F+o*J+l*B+c*Q,r[1]=h*E+f*I+u*R+d*q,r[5]=h*x+f*D+u*O+d*z,r[9]=h*w+f*H+u*U+d*Z,r[13]=h*F+f*J+u*B+d*Q,r[2]=g*E+y*I+m*R+p*q,r[6]=g*x+y*D+m*O+p*z,r[10]=g*w+y*H+m*U+p*Z,r[14]=g*F+y*J+m*B+p*Q,r[3]=M*E+b*I+A*R+S*q,r[7]=M*x+b*D+A*O+S*z,r[11]=M*w+b*H+A*U+S*Z,r[15]=M*F+b*J+A*B+S*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15],M=l*d-c*u,b=o*d-c*f,A=o*u-l*f,S=a*d-c*h,E=a*u-l*h,x=a*f-o*h;return e*(y*M-m*b+p*A)-n*(g*M-m*S+p*E)+s*(g*b-y*S+p*x)-r*(g*A-y*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],M=e*o-n*a,b=e*l-s*a,A=e*c-r*a,S=n*l-s*o,E=n*c-r*o,x=s*c-r*l,w=h*y-f*g,F=h*m-u*g,I=h*p-d*g,D=f*m-u*y,H=f*p-d*y,J=u*p-d*m,R=M*J-b*H+A*D+S*I-E*F+x*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return t[0]=(o*J-l*H+c*D)*O,t[1]=(s*H-n*J-r*D)*O,t[2]=(y*x-m*E+p*S)*O,t[3]=(u*E-f*x-d*S)*O,t[4]=(l*I-a*J-c*F)*O,t[5]=(e*J-s*I+r*F)*O,t[6]=(m*A-g*x-p*b)*O,t[7]=(h*x-u*A+d*b)*O,t[8]=(a*H-o*I+c*w)*O,t[9]=(n*I-e*H-r*w)*O,t[10]=(g*E-y*A+p*M)*O,t[11]=(f*A-h*E-d*M)*O,t[12]=(o*F-a*D-l*w)*O,t[13]=(e*D-n*F+s*w)*O,t[14]=(y*b-g*S-m*M)*O,t[15]=(h*S-f*b+u*M)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,y=a*h,m=a*f,p=o*f,M=l*c,b=l*h,A=l*f,S=n.x,E=n.y,x=n.z;return s[0]=(1-(y+p))*S,s[1]=(d+A)*S,s[2]=(g-b)*S,s[3]=0,s[4]=(d-A)*E,s[5]=(1-(u+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+b)*x,s[9]=(m-M)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),l=fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,f=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===In)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Cs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===In)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Cs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};no.prototype.isMatrix4=!0;var Se=no,fs=new V,Un=new Se,qf=new V(0,0,0),Zf=new V(1,1,1),Si=new V,ea=new V,Mn=new V,Zc=new Se,Jc=new xn,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jf=0,Kc=new V,ds=new xn,ci=new Se,na=new V,$s=new V,Kf=new V,jf=new xn,jc=new V(1,0,0),Qc=new V(0,1,0),$c=new V(0,0,1),th={type:"added"},Qf={type:"removed"},ps={type:"childadded",child:null},al={type:"childremoved",child:null},We=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new jn,n=new xn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new te}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(jc,t)}rotateY(t){return this.rotateOnAxis(Qc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Kc.copy(t).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jc,t)}translateY(t){return this.translateOnAxis(Qc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt($s,na,this.up):ci.lookAt(na,$s,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ci),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),ps.child=t,this.dispatchEvent(ps),ps.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qf),al.child=t,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};We.DEFAULT_UP=new V(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},$f={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($f)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=ec(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ol(a,r,t+1/3),this.g=ol(a,r,t),this.b=ol(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return ve.workingToColorSpace(hn.copy(this),t),Math.round(fe(hn.r*255,0,255))*65536+Math.round(fe(hn.g*255,0,255))*256+Math.round(fe(hn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=bn){ve.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(ia);let n=or(bi.h,ia.h,e),s=or(bi.s,ia.s,e),r=or(bi.l,ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Yt;Yt.NAMES=su;var dr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pr=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new V,hi=new V,ll=new V,ui=new V,ms=new V,gs=new V,eh=new V,cl=new V,hl=new V,ul=new V,fl=new Ve,dl=new Ve,pl=new Ve,Ei=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),hi.subVectors(n,e),ll.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(hi),l=Fn.dot(ll),c=hi.dot(hi),h=hi.dot(ll),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fl.setScalar(0),dl.setScalar(0),pl.setScalar(0),fl.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,n),pl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(pl,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),hi.subVectors(t,e),Fn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Fn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,n),gs.subVectors(r,n),cl.subVectors(t,n);let l=ms.dot(cl),c=gs.dot(cl);if(l<=0&&c<=0)return e.copy(n);hl.subVectors(t,s);let h=ms.dot(hl),f=gs.dot(hl);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ms,a);ul.subVectors(t,r);let d=ms.dot(ul),g=gs.dot(ul);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(gs,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return eh.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(eh,o);let p=1/(m+y+u);return a=y*p,o=u*p,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),ra.subVectors(this.max,tr),xs.subVectors(t.a,tr),vs.subVectors(t.b,tr),_s.subVectors(t.c,tr),Ai.subVectors(vs,xs),wi.subVectors(_s,vs),Hi.subVectors(xs,_s);let e=[0,-Ai.z,Ai.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,Ai.z,0,-Ai.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-Ai.y,Ai.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return!ml(e,xs,vs,_s,ra)||(e=[1,0,0,0,1,0,0,0,1],!ml(e,xs,vs,_s,ra))?!1:(aa.crossVectors(Ai,wi),e=[aa.x,aa.y,aa.z],ml(e,xs,vs,_s,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new V,new V,new V,new V,new V,new V,new V,new V],On=new V,sa=new Qn,xs=new V,vs=new V,_s=new V,Ai=new V,wi=new V,Hi=new V,tr=new V,ra=new V,aa=new V,Wi=new V;function ml(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var je=new V,oa=new Qt,td=0,De=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):iu(t,this.array)}};var mr=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gr=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},ed=new Qn,er=new V,gl=new V,gi=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ed.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(gl)),this.expandByPoint(er.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nd=0,Pn=new Se,xl=new We,ys=new V,Sn=new Qn,nr=new Qn,rn=new V,ze=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ef(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Sn.min,nr.min),Sn.expandByPoint(rn),rn.addVectors(Sn.max,nr.max),Sn.expandByPoint(rn)):(Sn.expandByPoint(nr.min),Sn.expandByPoint(nr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rn.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(t,c),rn.add(ys)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new V,l[F]=new V;let h=new V,f=new V,u=new V,d=new Qt,g=new Qt,y=new Qt,m=new V,p=new V;function M(F,I,D){c[F]=c[I]=c[D]=1,h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,F),g.fromBufferAttribute(r,I),y.fromBufferAttribute(r,D),f.sub(h),u.sub(h),g.sub(d),y.sub(d);let H=1/(g.x*y.y-y.x*g.y);isFinite(H)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(H),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(H),o[F].add(m),o[I].add(m),o[D].add(m),l[F].add(p),l[I].add(p),l[D].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,I=b.length;F<I;++F){let D=b[F],H=D.start,J=D.count;for(let R=H,O=H+J;R<O;R+=3)M(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let A=new V,S=new V,E=new V,x=new V;function w(F){E.fromBufferAttribute(s,F),x.copy(E);let I=o[F];A.copy(I),A.sub(E.multiplyScalar(E.dot(I))).normalize(),S.crossVectors(x,I);let H=S.dot(l[F])<0?-1:1;a.setXYZW(F,A.x,A.y,A.z,H)}for(let F=0,I=n.count;F<I;++F)c[F]&&w(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new De(u,h,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vl=new V,id=new V,sd=new te,mn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vl.subVectors(n,e).cross(id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sd.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rd=0,$n=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Bs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Ul,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new V,_l=new V,la=new V,ca=new V,Ci=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_l.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(_l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(la),o=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_l).addScaledVector(la,u),d}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,M=n.y-a.y,b=n.z-a.z,A=Math.abs(l),S=Math.abs(c),E=Math.abs(h),x,w,F,I,D,H,J,R,O,U,B,q;if(A>=S&&A>=E?(F=l,H=f,O=g,q=p,l>=0?(x=c,w=h,I=u,D=d,J=y,R=m,U=M,B=b):(x=h,w=c,I=d,D=u,J=m,R=y,U=b,B=M)):S>=E?(F=c,H=u,O=y,q=M,c>=0?(x=h,w=l,I=d,D=f,J=m,R=g,U=b,B=p):(x=l,w=h,I=f,D=d,J=g,R=m,U=p,B=b)):(F=h,H=d,O=m,q=b,h>=0?(x=l,w=c,I=f,D=u,J=g,R=y,U=p,B=M):(x=c,w=l,I=u,D=f,J=y,R=g,U=M,B=p)),F===0)return null;let z=x/F,Z=w/F,Q=1/F,j=I-z*H,ut=D-Z*H,k=J-z*O,ot=R-Z*O,pt=U-z*q,Lt=B-Z*q,ct=pt*ot-Lt*k,Vt=j*Lt-ut*pt,he=k*ut-ot*j;if(s){if(ct<0||Vt<0||he<0)return null}else if((ct<0||Vt<0||he<0)&&(ct>0||Vt>0||he>0))return null;let zt=ct+Vt+he;if(zt===0)return null;let de=Q*(ct*H+Vt*O+he*q);return(zt>0?de<0:de>0)?null:this.at(de/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ba=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Pr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nh=new Se,Xi=new Ci,ha=new gi,ih=new V,ua=new V,fa=new V,da=new V,yl=new V,pa=new V,sh=new V,ma=new V,Ye=class extends We{constructor(t=new ze,e=new Ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(yl.fromBufferAttribute(f,t),a?pa.addScaledVector(yl,h):pa.addScaledVector(yl.sub(e),h))}e.add(pa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(ha.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ha,ih)===null||Xi.origin.distanceToSquared(ih)>(t.far-t.near)**2))&&(nh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(nh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let A=M,S=b;A<S;A+=3){let E=o.getX(A),x=o.getX(A+1),w=o.getX(A+2);s=ga(this,p,t,n,c,h,f,E,x,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=o.getX(m),b=o.getX(m+1),A=o.getX(m+2);s=ga(this,a,t,n,c,h,f,M,b,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let A=M,S=b;A<S;A+=3){let E=A,x=A+1,w=A+2;s=ga(this,p,t,n,c,h,f,E,x,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=m,b=m+1,A=m+2;s=ga(this,a,t,n,c,h,f,M,b,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ad(i,t,e,n,s,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ui,o),l===null)return null;ma.copy(o),ma.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ma);return c<e.near||c>e.far?null:{distance:c,point:ma.clone(),object:i}}function ga(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ua),i.getVertexPosition(l,fa),i.getVertexPosition(c,da);let h=ad(i,t,e,n,ua,fa,da,sh);if(h){let f=new V;Ei.getBarycoord(sh,ua,fa,da,f),s&&(h.uv=Ei.getInterpolatedAttribute(s,o,l,c,f,new Qt)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,o,l,c,f,new Qt)),a&&(h.normal=Ei.getInterpolatedAttribute(a,o,l,c,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Ei.getNormal(ua,fa,da,u.normal),h.face=u,h.barycoord=f}return h}var xi=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=an,h=an,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new Se,rh=new Se,xa=[],ah=new Qn,od=new Se,ir=new Ye,sr=new gi,wn=class extends Ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,od)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),ah.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(ah)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),sr.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),rh.multiplyMatrices(n,Ms),ir.matrixWorld=rh,ir.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){let l=xa[a];l.instanceId=r,l.object=this,e.push(l)}xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(s*this.count),s,this.count,Fi,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yi=new gi,ld=new Qt(.5,.5),va=new V,Ri=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],M=r[12],b=r[13],A=r[14],S=r[15];if(s[0].setComponents(c-a,d-h,p-g,S-M).normalize(),s[1].setComponents(c+a,d+h,p+g,S+M).normalize(),s[2].setComponents(c+o,d+f,p+y,S+b).normalize(),s[3].setComponents(c-o,d-f,p-y,S-b).normalize(),n)s[4].setComponents(l,u,m,A).normalize(),s[5].setComponents(c-l,d-u,p-m,S-A).normalize();else if(s[4].setComponents(c-l,d-u,p-m,S-A).normalize(),e===In)s[5].setComponents(c+l,d+u,p+m,S+A).normalize();else if(e===Cs)s[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=ld.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oh=new Se,za=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(oh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ka=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lh=new Se,Tl=new Ci,_a=new gi,ya=new V,vr=class extends We{constructor(t=new ze,e=new ka){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;lh.copy(s).invert(),Tl.copy(t.ray).applyMatrix4(lh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,y=d;g<y;g++){let m=c.getX(g);ya.fromBufferAttribute(f,m),ch(ya,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,y=d;g<y;g++)ya.fromBufferAttribute(f,g),ch(ya,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ch(i,t,e,n,s,r,a){let o=Tl.distanceSqToPoint(i);if(o<e){let l=new V;Tl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _r=class extends vn{constructor(t=[],e=$i,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var vi=class extends vn{constructor(t,e,n=Vn,s,r,a,o=an,l=an,c,h=mi,f=1){if(h!==mi&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yr=class extends vi{constructor(t,e=Vn,n=$i,s,r,a=an,o=an,l,c=mi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pi=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function g(y,m,p,M,b,A,S,E,x,w,F){let I=A/x,D=S/w,H=A/2,J=S/2,R=E/2,O=x+1,U=w+1,B=0,q=0,z=new V;for(let Z=0;Z<U;Z++){let Q=Z*D-J;for(let j=0;j<O;j++){let ut=j*I-H;z[y]=ut*M,z[m]=Q*b,z[p]=R,c.push(z.x,z.y,z.z),z[y]=0,z[m]=0,z[p]=E>0?1:-1,h.push(z.x,z.y,z.z),f.push(j/x),f.push(1-Z/w),B+=1}}for(let Z=0;Z<w;Z++)for(let Q=0;Q<x;Q++){let j=u+Q+O*Z,ut=u+Q+O*(Z+1),k=u+(Q+1)+O*(Z+1),ot=u+(Q+1)+O*Z;l.push(j,ut,ot),l.push(ut,k,ot),q+=6}o.addGroup(d,q,F),d+=q,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sr=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,h=new Qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ti=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let b=0;b<c;b++){let A=b*f-r;g.push(A,-M,0),y.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let b=M+c*p,A=M+c*(p+1),S=M+1+c*(p+1),E=M+1+c*p;d.push(b,A,E),d.push(A,S,E)}this.setIndex(d),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var br=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new V,u=new V,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],b=p/n,A=a+b*o,S=t*Math.cos(A),E=Math.sqrt(t*t-S*S),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let F=w/e,I=s+F*r;f.x=-E*Math.cos(I),f.y=S,f.z=E*Math.sin(I),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(F+x,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let b=h[p][M+1],A=h[p][M],S=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&d.push(b,A,E),(p!==n-1||l<Math.PI)&&d.push(A,S,E)}this.setIndex(d),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hh(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var ru={clone:ns,merge:fn},hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Va=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qi=class extends $n{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Yt(16777215),this.specular=new Yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Pr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var un=class extends $n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Pr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ga=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ha=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Al:r=t,o=2*e-n;break;case wl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Al:a=t,l=2*n-e;break;case wl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,M=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,b=(-1-d)*m+(1.5+d)*y+.5*g,A=d*m-d*y;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+M*a[c+S]+b*a[l+S]+A*a[f+S];return r}},Xa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ya=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qa=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=d*u+g*2,M=f[p],b=f[p+1],A=t*u+g*2,S=h[A],E=h[A+1],x=dd(n,e,M,S,s);r[g]=au(x,y,b,E,m)}return r}};function au(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=au(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=fd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ma(t.settings)&&(n.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break;case Sl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ma(this.settings)&&(uh(this.settings.inTangents,t),uh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ma(this.settings)&&(fh(this.settings.inTangents,t),fh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[u+g]||y!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Na;var Li=class extends Tn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=lr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="color";var Ja=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="number";var Ka=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ar=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Tn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=lr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="vector";var Qa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ou=new Qa,$a=class{constructor(t){this.manager=t!==void 0?t:ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends We{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Tr=class extends wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ml=new Se,dh=new V,ph=new V,to=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sa=new V,ba=new xn,Jn=new V,Er=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,ba,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Sa,ba,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new V,mh=new Qt,gh=new Qt,gn=class extends Er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ar*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cr=class extends Er{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},El=class extends to{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new El}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bs=-90,As=1,Ns=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(bs,As,t,e);s.layers=this.layers,this.add(s);let r=new gn(bs,As,t,e);r.layers=this.layers,this.add(r);let a=new gn(bs,As,t,e);a.layers=this.layers,this.add(a);let o=new gn(bs,As,t,e);o.layers=this.layers,this.add(o);let l=new gn(bs,As,t,e);l.layers=this.layers,this.add(l);let c=new gn(bs,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},eo=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rc="\\[\\]\\.:\\/",pd=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",md="[^"+rc.replace("\\.","")+"]",gd=/((?:WC+[\/:])*)/.source.replace("WC",ac),xd=/(WCOD+)?/.source.replace("WCOD",md),vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),_d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),yd=new RegExp("^"+gd+xd+vd+_d+"$"),Md=["material","materials","bones","map"],Cl=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pd,"")}static parseTrackName(t){let e=yd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Md.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Cl;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var xh=new Se,Us=class{constructor(t,e,n=0,s=1/0){this.ray=new Ci(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(t,e=!0,n=[]){return Rl(t,this,n,e),n.sort(vh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Rl(t[s],this,n,e);return n.sort(vh),n}};function vh(i,t){return i.distance-t.distance}function Rl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Rl(r[a],t,e,!0)}}var Fs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var fc=class fc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};fc.prototype.isMatrix2=!0;var Pl=fc;var Rr=class extends zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function oc(i,t,e,n){let s=Sd(n);switch(e){case Zl:return i*t;case Fi:return i*t/s.components*s.byteLength;case co:return i*t/s.components*s.byteLength;case ni:return i*t*2/s.components*s.byteLength;case ho:return i*t*2/s.components*s.byteLength;case Jl:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case uo:return i*t*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(t,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(t,8)/2;case xo:case vo:case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case Fr:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oo:case Bo:case zo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ko:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Or:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sd(i){switch(i){case _n:case Wl:return{byteLength:1,components:1};case ks:case Xl:case Gn:return{byteLength:2,components:1};case oo:case lo:return{byteLength:2,components:4};case Vn:case ao:case Ln:return{byteLength:4,components:1};case Yl:case ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ru(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ad(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,zd=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,up=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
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
#endif`,Sp=`uniform sampler2D dfgLUT;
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
}`,bp=`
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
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
#endif`,zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform float backgroundBlurriness;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define NORMAL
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
}`,Ym=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Zm=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,jm=`#define TOON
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
}`,Qm=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:wd,alphahash_pars_fragment:Td,alphamap_fragment:Ed,alphamap_pars_fragment:Cd,alphatest_fragment:Rd,alphatest_pars_fragment:Pd,aomap_fragment:Id,aomap_pars_fragment:Ld,batching_pars_vertex:Dd,batching_vertex:Nd,begin_vertex:Ud,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:zd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Vd,clipping_planes_pars_vertex:Gd,clipping_planes_vertex:Hd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:Yd,color_vertex:qd,common:Zd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Kd,displacementmap_vertex:jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:$d,colorspace_fragment:tp,colorspace_pars_fragment:ep,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:ap,fog_vertex:op,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:up,lightmap_pars_fragment:fp,lights_lambert_fragment:dp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:xp,lights_toon_pars_fragment:vp,lights_phong_fragment:_p,lights_phong_pars_fragment:yp,lights_physical_fragment:Mp,lights_physical_pars_fragment:Sp,lights_fragment_begin:bp,lights_fragment_maps:Ap,lights_fragment_end:wp,lightprobes_pars_fragment:Tp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Pp,map_fragment:Ip,map_pars_fragment:Lp,map_particle_fragment:Dp,map_particle_pars_fragment:Np,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Fp,morphinstance_vertex:Op,morphcolor_vertex:Bp,morphnormal_vertex:zp,morphtarget_pars_vertex:kp,morphtarget_vertex:Vp,normal_fragment_begin:Gp,normal_fragment_maps:Hp,normal_pars_fragment:Wp,normal_pars_vertex:Xp,normal_vertex:Yp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:Qp,packing:$p,premultiplied_alpha_fragment:tm,project_vertex:em,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:am,shadowmap_pars_vertex:om,shadowmap_vertex:lm,shadowmask_pars_fragment:cm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:fm,skinnormal_vertex:dm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:xm,transmission_fragment:vm,transmission_pars_fragment:_m,uv_pars_fragment:ym,uv_pars_vertex:Mm,uv_vertex:Sm,worldpos_vertex:bm,background_vert:Am,background_frag:wm,backgroundCube_vert:Tm,backgroundCube_frag:Em,cube_vert:Cm,cube_frag:Rm,depth_vert:Pm,depth_frag:Im,distance_vert:Lm,distance_frag:Dm,equirect_vert:Nm,equirect_frag:Um,linedashed_vert:Fm,linedashed_frag:Om,meshbasic_vert:Bm,meshbasic_frag:zm,meshlambert_vert:km,meshlambert_frag:Vm,meshmatcap_vert:Gm,meshmatcap_frag:Hm,meshnormal_vert:Wm,meshnormal_frag:Xm,meshphong_vert:Ym,meshphong_frag:qm,meshphysical_vert:Zm,meshphysical_frag:Jm,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:Qm,points_frag:$m,shadow_vert:tg,shadow_frag:eg,sprite_vert:ng,sprite_frag:ig},Ct={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},si={basic:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:fn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:fn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:fn([Ct.points,Ct.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:fn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:fn([Ct.common,Ct.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:fn([Ct.sprite,Ct.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:fn([Ct.common,Ct.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:fn([Ct.lights,Ct.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};si.physical={uniforms:fn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Ho={r:0,b:0,g:0},sg=new Se,Pu=new te;Pu.set(-1,0,0,0,1,0,0,0,1);function rg(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let A=M.backgroundBlurriness>0;b=t.get(b,A)}return b}function g(M){let b=!1,A=d(M);A===null?m(a,o):A&&A.isColor&&(m(A,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,b){let A=d(b);A&&A.isCubeTexture?(c===void 0&&(c=new Ye(new Pi(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:ns(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(b.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pu),c.material.toneMapped=ve.getTransfer(A.colorSpace)!==Ce,(h!==A||f!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ye(new ti(2,2),new $e({name:"BackgroundMaterial",uniforms:ns(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ve.getTransfer(A.colorSpace)!==Ce,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(Ho,sc(i)),e.buffers.color.setClear(Ho.r,Ho.g,Ho.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:y,dispose:p}}function ag(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,H,J,R,O){let U=!1,B=f(D,R,J,H);r!==B&&(r=B,c(r.object)),U=d(D,R,J,O),U&&g(D,R,J,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,A(D,H,J,R),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,H,J,R){let O=R.wireframe===!0,U=n[H.id];U===void 0&&(U={},n[H.id]=U);let B=D.isInstancedMesh===!0?D.id:0,q=U[B];q===void 0&&(q={},U[B]=q);let z=q[J.id];z===void 0&&(z={},q[J.id]=z);let Z=z[O];return Z===void 0&&(Z=u(l()),z[O]=Z),Z}function u(D){let H=[],J=[],R=[];for(let O=0;O<e;O++)H[O]=0,J[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:J,attributeDivisors:R,object:D,attributes:{},index:null}}function d(D,H,J,R){let O=r.attributes,U=H.attributes,B=0,q=J.getAttributes();for(let z in q)if(q[z].location>=0){let Q=O[z],j=U[z];if(j===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),Q===void 0||Q.attribute!==j||j&&Q.data!==j.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function g(D,H,J,R){let O={},U=H.attributes,B=0,q=J.getAttributes();for(let z in q)if(q[z].location>=0){let Q=U[z];Q===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let j={};j.attribute=Q,Q&&Q.data&&(j.data=Q.data),O[z]=j,B++}r.attributes=O,r.attributesNum=B,r.index=R}function y(){let D=r.newAttributes;for(let H=0,J=D.length;H<J;H++)D[H]=0}function m(D){p(D,0)}function p(D,H){let J=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;J[D]=1,R[D]===0&&(i.enableVertexAttribArray(D),R[D]=1),O[D]!==H&&(i.vertexAttribDivisor(D,H),O[D]=H)}function M(){let D=r.newAttributes,H=r.enabledAttributes;for(let J=0,R=H.length;J<R;J++)H[J]!==D[J]&&(i.disableVertexAttribArray(J),H[J]=0)}function b(D,H,J,R,O,U,B){B===!0?i.vertexAttribIPointer(D,H,J,O,U):i.vertexAttribPointer(D,H,J,R,O,U)}function A(D,H,J,R){y();let O=R.attributes,U=J.getAttributes(),B=H.defaultAttributeValues;for(let q in U){let z=U[q];if(z.location>=0){let Z=O[q];if(Z===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let Q=Z.normalized,j=Z.itemSize,ut=t.get(Z);if(ut===void 0)continue;let k=ut.buffer,ot=ut.type,pt=ut.bytesPerElement,Lt=ot===i.INT||ot===i.UNSIGNED_INT||Z.gpuType===ao;if(Z.isInterleavedBufferAttribute){let ct=Z.data,Vt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,he=Z.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let zt=0;zt<z.locationSize;zt++)p(z.location+zt,ct.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let zt=0;zt<z.locationSize;zt++)m(z.location+zt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let zt=0;zt<z.locationSize;zt++)b(z.location+zt,j/z.locationSize,ot,Q,Vt*pt,(he+j/z.locationSize*zt)*pt,Lt)}else{if(Z.isInstancedBufferAttribute){for(let ct=0;ct<z.locationSize;ct++)p(z.location+ct,Z.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ct=0;ct<z.locationSize;ct++)m(z.location+ct);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ct=0;ct<z.locationSize;ct++)b(z.location+ct,j/z.locationSize,ot,Q,j*pt,j/z.locationSize*ct*pt,Lt)}}else if(B!==void 0){let Q=B[q];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}M()}function S(){F();for(let D in n){let H=n[D];for(let J in H){let R=H[J];for(let O in R){let U=R[O];for(let B in U)h(U[B].object),delete U[B];delete R[O]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let H=n[D.id];for(let J in H){let R=H[J];for(let O in R){let U=R[O];for(let B in U)h(U[B].object),delete U[B];delete R[O]}}delete n[D.id]}function x(D){for(let H in n){let J=n[H];for(let R in J){let O=J[R];if(O[D.id]===void 0)continue;let U=O[D.id];for(let B in U)h(U[B].object),delete U[B];delete O[D.id]}}}function w(D){for(let H in n){let J=n[H],R=D.isInstancedMesh===!0?D.id:0,O=J[R];if(O!==void 0){for(let U in O){let B=O[U];for(let q in B)h(B[q].object),delete B[q];delete O[U]}delete J[R],Object.keys(J).length===0&&delete n[H]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function og(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Hn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_n&&x!==Ln&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:A,maxSamples:S,samples:E}}function cg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,A=p.clippingState||null;l.value=A,A=h(g,u,b,d);for(let S=0;S!==b;++S)A[S]=e[S];p.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,A=d;b!==y;++b,A+=4)a.copy(f[b]).applyMatrix4(M,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Vr=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Ki});r.uniforms.tEquirect.value=e;let a=new Ye(s,r),o=e.minFilter;return e.minFilter===En&&(e.minFilter=Qe),new Ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},lu=256,hg=3,ug=20,Iu=256,Lu=16,fg=3,dg=new V,pg=new Yt,Xo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new Ye(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=dg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(pg));let m=new Ns(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lu,nc(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===zs?this._setSize(t.image.length===0?lu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=cu(t,!1,!1),n=Math.log2(t)-hg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$i||t.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mg(),this._integrationMaterial=gg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-fg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Iu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function cu(i,t,e){return new Vr(i,{minFilter:En,generateMipmaps:t,type:Gn,colorSpace:cr,depthBuffer:e})}function Gr(i,t,e){return new $e({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Je,blending:Ki,depthTest:!1,depthWrite:!1})}function mg(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Iu}u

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
	`)}function gg(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lu}},`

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
	`)}function xg(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ug}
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
	`)}function hu(){return Gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uu(){return Gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===io||d===so)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Vr(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===io||d===so,y=d===$i||d===zs;if(g||y){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Xo(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Xo(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===io?u.mapping=$i:d===so&&(u.mapping=zs),u}function l(u){let d=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function _g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&rr("WebGLRenderer: "+n+" extension not supported."),s}}}function yg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=y!==null?y.array.length:m.array.length/3-1,b=m.count>=65535?gr:mr,A=new b(Math.ceil(M/3)*6,1),S=A.array;if(y!==null){let x=y.array;p=y.version;for(let w=0,F=0;w<M;w+=3){let I=x[w+0],D=x[w+1],H=x[w+2];S[F++]=I,S[F++]=D,S[F++]=D,S[F++]=H,S[F++]=H,S[F++]=I}}else{p=m.version;for(let x=0,w=0;x<M;x+=3){let F=x+0,I=x+1,D=x+2;S[w++]=F,S[w++]=I,S[w++]=I,S[w++]=D,S[w++]=D,S[w++]=F}}A.version=p;let E=r.get(g);E&&t.remove(E),r.set(g,A)}function u(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Mg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=u[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bg(i,t,e){let n=new WeakMap,s=new Ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let F=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let A=o.attributes.position.count*b,S=1;A>t.maxTextureSize&&(S=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let E=new Float32Array(A*S*4*f),x=new fr(E,A,S,f);x.type=Ln,x.needsUpdate=!0;let w=b*4;for(let I=0;I<f;I++){let D=m[I],H=p[I],J=M[I],R=A*S*4*I;for(let O=0;O<D.count;O++){let U=O*w;d===!0&&(s.fromBufferAttribute(D,O),E[R+U+0]=s.x,E[R+U+1]=s.y,E[R+U+2]=s.z,E[R+U+3]=0),g===!0&&(s.fromBufferAttribute(H,O),E[R+U+4]=s.x,E[R+U+5]=s.y,E[R+U+6]=s.z,E[R+U+7]=0),y===!0&&(s.fromBufferAttribute(J,O),E[R+U+8]=s.x,E[R+U+9]=s.y,E[R+U+10]=s.z,E[R+U+11]=J.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Qt(A,S)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ag(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var wg={[Fl]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[zl]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function Tg(i,t,e,n,s,r){let a=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ze;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let f=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(h,f),d=new Cr(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,M=null,b=[],A=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),l!==null&&l.setSize(S,E);for(let x=0;x<b.length;x++){let w=b[x];w.setSize&&w.setSize(S,E)}},this.setEffects=function(S){b=S,A=b.length>0&&b[0].isRenderPass===!0;let E=a.width,x=a.height;b.length>0&&o===null&&(o=new An(E,x,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new An(E,x,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(F=>F.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new vi(E,x),r===!0&&(c.format=_i,c.type=ts)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let F=0;F<b.length;F++){let I=b[F];I.setSize&&I.setSize(E,x),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,E){if(m||S.toneMapping===ei&&b.length===0)return!1;if(M=E,E!==null){let x=E.width,w=E.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return A===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=ei,!0},this.hasRenderPass=function(){return A},this.end=function(S,E){S.toneMapping=p,m=!0;let x=a,w=o;for(let F=0;F<b.length;F++){let I=b[F];I.enabled!==!1&&(I.render(S,w,x,E),I.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,f.defines={},ve.getTransfer(g)===Ce&&(f.defines.SRGB_TRANSFER="");let F=wg[y];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(M),S.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Du=new vn,Nu=new vi(1,1),Uu=new yr(1),Fu=new fr,Ou=new Oa,Bu=new _r,fu=[],du=[],pu=new Float32Array(16),mu=new Float32Array(9),gu=new Float32Array(4);function Hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qo(i,t){let e=du[t];e===void 0&&(e=new Int32Array(t),du[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;gu.set(n),i.uniformMatrix2fv(this.addr,!1,gu),en(e,n)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;mu.set(n),i.uniformMatrix3fv(this.addr,!1,mu),en(e,n)}}function Dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;pu.set(n),i.uniformMatrix4fv(this.addr,!1,pu),en(e,n)}}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function Bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Zo(i){return i.version===0&&(i.compareFunction=Ql,i.needsUpdate=!0),i}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zo(Nu):r=Du,e.setTexture2D(t||r,s)}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ou,s)}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zo(Uu):r=Bu,e.setTextureCube(t||r,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fu,s)}function Yg(i){switch(i){case 5126:return Eg;case 35664:return Cg;case 35665:return Rg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}function qg(i,t){i.uniform1fv(this.addr,t)}function Zg(i,t){let e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function Jg(i,t){let e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function Kg(i,t){let e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function jg(i,t){let e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qg(i,t){let e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $g(i,t){let e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function t0(i,t){i.uniform1iv(this.addr,t)}function e0(i,t){i.uniform2iv(this.addr,t)}function n0(i,t){i.uniform3iv(this.addr,t)}function i0(i,t){i.uniform4iv(this.addr,t)}function s0(i,t){i.uniform1uiv(this.addr,t)}function r0(i,t){i.uniform2uiv(this.addr,t)}function a0(i,t){i.uniform3uiv(this.addr,t)}function o0(i,t){i.uniform4uiv(this.addr,t)}function l0(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zo(Nu):a=Du;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function c0(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ou,r[a])}function h0(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zo(Uu):a=Bu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function u0(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fu,r[a])}function f0(i){switch(i){case 5126:return qg;case 35664:return Zg;case 35665:return Jg;case 35666:return Kg;case 35674:return jg;case 35675:return Qg;case 35676:return $g;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}var mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yg(e.type)}},gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function xu(i,t){i.seq.push(t),i.map[t.id]=t}function d0(i,t,e){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),a=dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xu(e,c===void 0?new mc(o,i,t):new gc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new xc(o),xu(e,f)),e=f}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);d0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function vu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var p0=37297,m0=0;function g0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _u=new te;function x0(i){ve._getMatrix(_u,ve.workingColorSpace,i);let t=`mat3( ${_u.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case hr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+g0(i.getShaderSource(t),o)}else return r}function v0(i,t){let e=x0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _0={[Fl]:"Linear",[Ol]:"Reinhard",[Bl]:"Cineon",[zl]:"ACESFilmic",[Vl]:"AgX",[Gl]:"Neutral",[kl]:"Custom"};function y0(i,t){let e=_0[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wo=new V;function M0(){ve.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),t=Wo.y.toFixed(4),e=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function b0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function kr(i){return i!==""}function Mu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Su(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(w0,T0)}function T0(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vc(e)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(i){return i.replace(E0,C0)}function C0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Au(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var R0={[Ji]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function P0(i){return R0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I0={[zs]:"ENVMAP_MODE_REFRACTION"};function L0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":I0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D0={[Pr]:"ENVMAP_BLENDING_MULTIPLY",[kh]:"ENVMAP_BLENDING_MIX",[Vh]:"ENVMAP_BLENDING_ADD"};function N0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":D0[i.combine]||"ENVMAP_BLENDING_NONE"}function U0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=P0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L0(e),f=N0(e),u=S0(e),d=b0(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(kr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(y=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?ce.tonemapping_pars_fragment:"",e.toneMapping!==ei?y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,v0("linearToOutputTexel",e.outputColorSpace),M0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),a=vc(a),a=Mu(a,e),a=Su(a,e),o=vc(o),o=Mu(o,e),o=Su(o,e),a=bu(a),o=bu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+y+a,b=p+m+o,A=vu(s,s.VERTEX_SHADER,M),S=vu(s,s.FRAGMENT_SHADER,b);s.attachShader(g,A),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(A)||"",J=s.getShaderInfoLog(S)||"",R=D.trim(),O=H.trim(),U=J.trim(),B=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,S);else{let z=yu(s,A,"vertex"),Z=yu(s,S,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+z+`
`+Z)}else R!==""?jt("WebGLProgram: Program Info Log:",R):(O===""||U==="")&&(q=!1);q&&(I.diagnostics={runnable:B,programLog:R,vertexShader:{log:O,prefix:y},fragmentShader:{log:U,prefix:m}})}s.deleteShader(A),s.deleteShader(S),x=new Gs(s,g),w=A0(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,p0)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=S,this}var F0=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yc(t),e.set(t,n)),n}},yc=class{constructor(t){this.id=F0++,this.code=t,this.usedTimes=0}};function O0(i){return i===ni||i===Fr||i===Or}function B0(i,t,e,n,s,r){let a=new Ls,o=new _c,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,F,I,D,H){let J=I.fog,R=D.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||O,U),q=u[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let Z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Q=Z!==void 0?Z.length:0,j=0;R.morphAttributes.position!==void 0&&(j=1),R.morphAttributes.normal!==void 0&&(j=2),R.morphAttributes.color!==void 0&&(j=3);let ut,k,ot,pt;if(q){let Tt=si[q];ut=Tt.vertexShader,k=Tt.fragmentShader}else{ut=x.vertexShader,k=x.fragmentShader;let Tt=o.getVertexShaderStage(x),Ae=o.getFragmentShaderStage(x);o.update(x,Tt,Ae),ot=Tt.id,pt=Ae.id}let Lt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Vt=D.isInstancedMesh===!0,he=D.isBatchedMesh===!0,zt=!!x.map,de=!!x.matcap,mt=!!B,It=mt&&B.isPMREMTexture===!0,kt=!!x.aoMap,lt=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,Bt=!!x.normalMap,Fe=!!x.displacementMap,me=!!x.emissiveMap,ee=!!x.metalnessMap,_e=!!x.roughnessMap,Ke=x.anisotropy>0,N=x.clearcoat>0,Pe=x.diffuseRoughness>0,be=x.dispersion>0,Ee=x.retroreflectivity>0,At=x.iridescence>0,ke=x.sheen>0,Ht=x.transmission>0,Jt=Ke&&!!x.anisotropyMap,C=N&&!!x.clearcoatMap,_=N&&!!x.clearcoatNormalMap,G=N&&!!x.clearcoatRoughnessMap,ft=Pe&&!!x.diffuseRoughnessMap,at=At&&!!x.iridescenceMap,ht=At&&!!x.iridescenceThicknessMap,vt=ke&&!!x.sheenColorMap,it=ke&&!!x.sheenRoughnessMap,st=!!x.specularMap,_t=!!x.specularColorMap,P=!!x.specularIntensityMap,rt=Ht&&!!x.transmissionMap,tt=Ht&&!!x.thicknessMap,Mt=!!x.gradientMap,dt=!!x.alphaMap,yt=x.alphaTest>0,wt=!!x.alphaHash,ne=!!x.extensions,gt=ei;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Xt=It?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ie={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:ut,fragmentShader:k,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:he,batchingColor:he&&D._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&D.instanceColor!==null,instancingMorph:Vt&&D.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:de,envMap:mt,envMapMode:mt&&B.mapping,envMapPMREM:It,envMapMaxLod:It?Xt.length-1:null,envMapSize:It?Xt[0].width:null,aoMap:kt,lightMap:lt,bumpMap:Dt,normalMap:Bt,displacementMap:Fe,emissiveMap:me,normalMapObjectSpace:Bt&&x.normalMapType===Wh,normalMapTangentSpace:Bt&&x.normalMapType===Br,packedNormalMap:Bt&&x.normalMapType===Br&&O0(x.normalMap.format),metalnessMap:ee,roughnessMap:_e,anisotropy:Ke,anisotropyMap:Jt,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:_,clearcoatRoughnessMap:G,diffuseRoughness:Pe,diffuseRoughnessMap:ft,dispersion:be,retroreflection:Ee,iridescence:At,iridescenceMap:at,iridescenceThicknessMap:ht,sheen:ke,sheenColorMap:vt,sheenRoughnessMap:it,specularMap:st,specularColorMap:_t,specularIntensityMap:P,transmission:Ht,transmissionMap:rt,thicknessMap:tt,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===Bs&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:yt,alphaHash:wt,combine:x.combine,mapUv:zt&&d(x.map.channel),aoMapUv:kt&&d(x.aoMap.channel),lightMapUv:lt&&d(x.lightMap.channel),bumpMapUv:Dt&&d(x.bumpMap.channel),normalMapUv:Bt&&d(x.normalMap.channel),displacementMapUv:Fe&&d(x.displacementMap.channel),emissiveMapUv:me&&d(x.emissiveMap.channel),metalnessMapUv:ee&&d(x.metalnessMap.channel),roughnessMapUv:_e&&d(x.roughnessMap.channel),anisotropyMapUv:Jt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(x.sheenRoughnessMap.channel),specularMapUv:st&&d(x.specularMap.channel),specularColorMapUv:_t&&d(x.specularColorMap.channel),specularIntensityMapUv:P&&d(x.specularIntensityMap.channel),transmissionMapUv:rt&&d(x.transmissionMap.channel),thicknessMapUv:tt&&d(x.thicknessMap.channel),alphaMapUv:dt&&d(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Bt||Ke),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(zt||dt),fog:!!J,useFog:x.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&Bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:j,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:H.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:me&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xe,flipSided:x.side===Je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)w.push(F),w.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(w,x),p(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let w=u[x.type],F;if(w){let I=si[w];F=ru.clone(I.uniforms)}else F=x.uniforms;return F}function b(x,w){let F=h.get(w);return F!==void 0?++F.usedTimes:(F=new U0(i,w,x,s),c.push(F),h.set(w,F)),F}function A(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:b,releaseProgram:A,releaseShaderCache:S,programs:c,dispose:E}}function z0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,y,m,p){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,d,g,y,m,p,M){M.reversedDepth===!0&&(m=-m);let b=o(u,d,g,y,m,p);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(u,d,g,y,m,p){let M=o(u,d,g,y,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||k0),n.length>1&&n.sort(d||wu),s.length>1&&s.sort(d||wu)}function f(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function V0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Tu,i.set(n,[a])):s>=r.length?(a=new Tu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function G0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Yt};break;case"SpotLight":e={position:new V,direction:new V,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function H0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var W0=0;function X0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y0(i){let t=new G0,e=H0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Se,a=new Se;function o(c){let h=0,f=0,u=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,M=0,b=0,A=0,S=0,E=0,x=0,w=0,F=0,I=0;c.sort(X0);for(let H=0,J=c.length;H<J;H++){let R=c[H],O=R.color,U=R.intensity,B=R.distance,q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ni?q=R.shadow.map.texture:q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=O.r*U,f+=O.g*U,u+=O.b*U;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],U);I++}else if(R.isSunLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,Q=e.get(R);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=q;let j=Z.getViewportCount();for(let ut=0;ut<j;ut++)n.sunShadowMatrix[y+ut]=Z.getMatrix(ut),n.sunShadowCascade[y+ut]=Z._cascadeData[ut];y+=j,g++}n.sun[d]=z,d++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,Q=e.get(R);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=R.shadow.matrix,S++}n.directional[m]=z,m++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(O).multiplyScalar(U),z.distance=B,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[M]=z;let Z=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,Z.updateMatrices(R),R.castShadow&&F++),n.spotLightMatrix[M]=Z.matrix,R.castShadow){let Q=e.get(R);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=q,x++}M++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(O).multiplyScalar(U),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=z,b++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let Z=R.shadow,Q=e.get(R);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=R.shadow.matrix,E++}n.point[p]=z,p++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(U),z.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[A]=z,A++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==M||D.rectAreaLength!==b||D.hemiLength!==A||D.numSunShadows!==g||D.numDirectionalShadows!==S||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==w||D.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=b,n.point.length=p,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-F,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=I,D.sunLength=d,D.directionalLength=m,D.pointLength=p,D.spotLength=M,D.rectAreaLength=b,D.hemiLength=A,D.numSunShadows=g,D.numDirectionalShadows=S,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=w,D.numLightProbes=I,n.version=W0++)}function l(c,h){let f=0,u=0,d=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let A=c[M];if(A.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(p),f++}else if(A.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(A.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(A.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(p),d++}else if(A.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Eu(i){let t=new Y0(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function q0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Eu(i),t.set(s,[o])):r>=a.length?(o=new Eu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J0=`uniform sampler2D shadow_pass;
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
}`,K0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],j0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Cu=new Se,zr=new V,pc=new V;function Q0(i,t,e){let n=new Ri,s=new Qt,r=new Qt,a=new Ve,o=new Ga,l=new Ha,c={},h=e.maxTextureSize,f={[Ui]:Je,[Je]:Ui,[Xe]:Xe},u=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Z0,fragmentShader:J0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ye(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let p=this.type;this.render=function(E,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Mh&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ki),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let J=p!==this.type;J&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=E.length;R<O;R++){let U=E[R],B=U.shadow;if(B===void 0){jt("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();s.multiply(q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,B.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||J===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Os){if(U.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new An(s.x,s.y,{format:ni,type:Gn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new vi(s.x,s.y,Ln),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=mi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an}else U.isPointLight?(B.map=new Vr(s.x),B.map.depthTexture=new yr(s.x,Vn)):(B.map=new An(s.x,s.y),B.map.depthTexture=new vi(s.x,s.y,Vn)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=mi,this.type===Ji?(B.map.depthTexture.compareFunction=z?jl:Kl,B.map.depthTexture.minFilter=Qe,B.map.depthTexture.magFilter=Qe):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,w);let Q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let j=0;j<Z;j++){let ut=B.getCamera(j);if(U.isPointLight){let k=B.camera,ot=B.matrix,pt=U.distance||k.far;pt!==k.far&&(k.far=pt,k.updateProjectionMatrix()),zr.setFromMatrixPosition(U.matrixWorld),k.position.copy(zr),pc.copy(k.position),pc.add(K0[j]),k.up.copy(j0[j]),k.lookAt(pc),k.updateMatrixWorld(),ot.makeTranslation(-zr.x,-zr.y,-zr.z),Cu.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Cu,k.coordinateSystem,k.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,j),i.clear();else{j===0&&(i.setRenderTarget(B.map),i.clear());let k=B.getViewport(j);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),H.viewport(a)}n=B.getFrustum(j),A(x,w,ut,U,Q,this.type)}B.isPointLightShadow!==!0&&this.type===Os&&M(B,w),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(F,I,D)};function M(E,x){let w=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new An(s.x,s.y,{format:ni,type:Gn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,w,d,y,null)}function b(E,x,w,F){let I=null,D=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)I=D;else if(I=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=I.uuid,J=x.uuid,R=c[H];R===void 0&&(R={},c[H]=R);let O=R[J];O===void 0&&(O=I.clone(),R[J]=O,x.addEventListener("dispose",S)),I=O}if(I.visible=x.visible,I.wireframe=x.wireframe,F===Os?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:f[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=i.properties.get(I);H.light=w}return I}function A(E,x,w,F,I,D){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Os)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let R=t.update(E),O=E.material;if(Array.isArray(O)){let U=R.groups;for(let B=0,q=U.length;B<q;B++){let z=U[B],Z=O[z.materialIndex];if(Z&&Z.visible){let Q=b(E,Z,F,D);E.onBeforeShadow(i,E,x,w,R,Q,z),i.renderBufferDirect(w,null,R,Q,E,z),E.onAfterShadow(i,E,x,w,R,Q,z)}}}else if(O.visible){let U=b(E,O,F,D);E.onBeforeShadow(i,E,x,w,R,U,null),i.renderBufferDirect(w,null,R,U,E,null),E.onAfterShadow(i,E,x,w,R,U,null)}}let J=E.children;for(let R=0,O=J.length;R<O;R++)A(J[R],x,w,F,I,D)}function S(E){E.target.removeEventListener("dispose",S);for(let w in c){let F=c[w],I=E.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function $0(i,t){function e(){let P=!1,rt=new Ve,tt=null,Mt=new Ve(0,0,0,0);return{setMask:function(dt){tt!==dt&&!P&&(i.colorMask(dt,dt,dt,dt),tt=dt)},setLocked:function(dt){P=dt},setClear:function(dt,yt,wt,ne,gt){gt===!0&&(dt*=ne,yt*=ne,wt*=ne),rt.set(dt,yt,wt,ne),Mt.equals(rt)===!1&&(i.clearColor(dt,yt,wt,ne),Mt.copy(rt))},reset:function(){P=!1,tt=null,Mt.set(-1,0,0,0)}}}function n(){let P=!1,rt=!1,tt=null,Mt=null,dt=null;return{setReversed:function(yt){if(rt!==yt){let wt=t.get("EXT_clip_control");yt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),rt=yt;let ne=dt;dt=null,this.setClear(ne)}},getReversed:function(){return rt},setTest:function(yt){yt?ct(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(yt){tt!==yt&&!P&&(i.depthMask(yt),tt=yt)},setFunc:function(yt){if(rt&&(yt=eu[yt]),Mt!==yt){switch(yt){case Ta:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=yt}},setLocked:function(yt){P=yt},setClear:function(yt){dt!==yt&&(dt=yt,rt&&(yt=1-yt),i.clearDepth(yt))},reset:function(){P=!1,tt=null,Mt=null,dt=null,rt=!1}}}function s(){let P=!1,rt=null,tt=null,Mt=null,dt=null,yt=null,wt=null,ne=null,gt=null;return{setTest:function(Xt){P||(Xt?ct(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Xt){rt!==Xt&&!P&&(i.stencilMask(Xt),rt=Xt)},setFunc:function(Xt,ie,Tt){(tt!==Xt||Mt!==ie||dt!==Tt)&&(i.stencilFunc(Xt,ie,Tt),tt=Xt,Mt=ie,dt=Tt)},setOp:function(Xt,ie,Tt){(yt!==Xt||wt!==ie||ne!==Tt)&&(i.stencilOp(Xt,ie,Tt),yt=Xt,wt=ie,ne=Tt)},setLocked:function(Xt){P=Xt},setClear:function(Xt){gt!==Xt&&(i.clearStencil(Xt),gt=Xt)},reset:function(){P=!1,rt=null,tt=null,Mt=null,dt=null,yt=null,wt=null,ne=null,gt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],y=null,m=!1,p=null,M=null,b=null,A=null,S=null,E=null,x=null,w=new Yt(0,0,0),F=0,I=!1,D=null,H=null,J=null,R=null,O=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=q>=2);let Z=null,Q={},j=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),k=new Ve().fromArray(j),ot=new Ve().fromArray(ut);function pt(P,rt,tt,Mt){let dt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(P,yt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<tt;wt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(rt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return yt}let Lt={};Lt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(Ts),Dt(!1),Bt(Il),ct(i.CULL_FACE),kt(Ki);function ct(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Vt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function he(P,rt){return u[P]!==rt?(i.bindFramebuffer(P,rt),u[P]=rt,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function zt(P,rt){let tt=g,Mt=!1;if(P){tt=d.get(rt),tt===void 0&&(tt=[],d.set(rt,tt));let dt=P.textures;if(tt.length!==dt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,wt=dt.length;yt<wt;yt++)tt[yt]=i.COLOR_ATTACHMENT0+yt;tt.length=dt.length,Mt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(tt)}function de(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let mt={[Qi]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};mt[wh]=i.MIN,mt[Th]=i.MAX;let It={[Eh]:i.ZERO,[Ch]:i.ONE,[Rh]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[Ul]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(P,rt,tt,Mt,dt,yt,wt,ne,gt,Xt){if(P===Ki){m===!0&&(Vt(i.BLEND),m=!1);return}if(m===!1&&(ct(i.BLEND),m=!0),P!==Sh){if(P!==p||Xt!==I){if((M!==Qi||S!==Qi)&&(i.blendEquation(i.FUNC_ADD),M=Qi,S=Qi),Xt)switch(P){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",P);break}else switch(P){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",P);break}b=null,A=null,E=null,x=null,w.set(0,0,0),F=0,p=P,I=Xt}return}dt=dt||rt,yt=yt||tt,wt=wt||Mt,(rt!==M||dt!==S)&&(i.blendEquationSeparate(mt[rt],mt[dt]),M=rt,S=dt),(tt!==b||Mt!==A||yt!==E||wt!==x)&&(i.blendFuncSeparate(It[tt],It[Mt],It[yt],It[wt]),b=tt,A=Mt,E=yt,x=wt),(ne.equals(w)===!1||gt!==F)&&(i.blendColor(ne.r,ne.g,ne.b,gt),w.copy(ne),F=gt),p=P,I=!1}function lt(P,rt){P.side===Xe?Vt(i.CULL_FACE):ct(i.CULL_FACE);let tt=P.side===Je;rt&&(tt=!tt),Dt(tt),P.blending===Bs&&P.transparent===!1?kt(Ki):kt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let Mt=P.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),me(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function Bt(P){P!==_h?(ct(i.CULL_FACE),P!==H&&(P===Il?i.cullFace(i.BACK):P===yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),H=P}function Fe(P){P!==J&&(B&&i.lineWidth(P),J=P)}function me(P,rt,tt){P?(ct(i.POLYGON_OFFSET_FILL),(R!==rt||O!==tt)&&(R=rt,O=tt,a.getReversed()&&(rt=-rt,tt=-tt),i.polygonOffset(rt,tt))):Vt(i.POLYGON_OFFSET_FILL)}function ee(P){P?ct(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function _e(P){P===void 0&&(P=i.TEXTURE0+U-1),Z!==P&&(i.activeTexture(P),Z=P)}function Ke(P,rt,tt){tt===void 0&&(Z===null?tt=i.TEXTURE0+U-1:tt=Z);let Mt=Q[tt];Mt===void 0&&(Mt={type:void 0,texture:void 0},Q[tt]=Mt),(Mt.type!==P||Mt.texture!==rt)&&(Z!==tt&&(i.activeTexture(tt),Z=tt),i.bindTexture(P,rt||Lt[P]),Mt.type=P,Mt.texture=rt)}function N(){let P=Q[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Pe(){try{i.compressedTexImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function At(){try{i.texSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function Jt(){try{i.texStorage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function C(){try{i.texStorage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function _(){try{i.texImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function G(){try{i.texImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function ft(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function at(P,rt){f[P]!==rt&&(i.pixelStorei(P,rt),f[P]=rt)}function ht(P){k.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),k.copy(P))}function vt(P){ot.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ot.copy(P))}function it(P,rt){let tt=c.get(rt);tt===void 0&&(tt=new WeakMap,c.set(rt,tt));let Mt=tt.get(P);Mt===void 0&&(Mt=i.getUniformBlockIndex(rt,P.name),i.uniformBlockBinding(rt,Mt,Mt),tt.set(P,Mt))}function st(P,rt,tt){let dt=c.get(rt).get(P);l[dt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,tt),l[dt]=tt)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,Q={},u={},l={},d=new WeakMap,g=[],y=null,m=!1,p=null,M=null,b=null,A=null,S=null,E=null,x=null,w=new Yt(0,0,0),F=0,I=!1,D=null,H=null,J=null,R=null,O=null,k.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Vt,bindFramebuffer:he,drawBuffers:zt,useProgram:de,setBlending:kt,setMaterial:lt,setFlipSided:Dt,setCullFace:Bt,setLineWidth:Fe,setPolygonOffset:me,setScissorTest:ee,activeTexture:_e,bindTexture:Ke,unbindTexture:N,compressedTexImage2D:Pe,compressedTexImage3D:be,texImage2D:_,texImage3D:G,pixelStorei:at,getParameter:ft,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:Jt,texStorage3D:C,texSubImage2D:Ee,texSubImage3D:At,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ht,scissor:ht,viewport:vt,reset:_t}}function tx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,y=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,_){return m?new OffscreenCanvas(C,_):ur("canvas")}function M(C,_,G){let ft=1,at=Jt(C);if((at.width>G||at.height>G)&&(ft=G/Math.max(at.width,at.height)),ft<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ht=Math.floor(ft*at.width),vt=Math.floor(ft*at.height);u===void 0&&(u=p(ht,vt));let it=_?p(ht,vt):u;return it.width=ht,it.height=vt,it.getContext("2d").drawImage(C,0,0,ht,vt),jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+ht+"x"+vt+")."),it}else return"data"in C&&jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function b(C){return C.generateMipmaps}function A(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,_,G,ft,at,ht=!1){if(C!==null){if(i[C]!==void 0)return i[C];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let vt;ft&&(vt=t.get("EXT_texture_norm16"),vt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=_;if(_===i.RED&&(G===i.FLOAT&&(it=i.R32F),G===i.HALF_FLOAT&&(it=i.R16F),G===i.UNSIGNED_BYTE&&(it=i.R8),G===i.UNSIGNED_SHORT&&vt&&(it=vt.R16_EXT),G===i.SHORT&&vt&&(it=vt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(it=i.R8UI),G===i.UNSIGNED_SHORT&&(it=i.R16UI),G===i.UNSIGNED_INT&&(it=i.R32UI),G===i.BYTE&&(it=i.R8I),G===i.SHORT&&(it=i.R16I),G===i.INT&&(it=i.R32I)),_===i.RG&&(G===i.FLOAT&&(it=i.RG32F),G===i.HALF_FLOAT&&(it=i.RG16F),G===i.UNSIGNED_BYTE&&(it=i.RG8),G===i.UNSIGNED_SHORT&&vt&&(it=vt.RG16_EXT),G===i.SHORT&&vt&&(it=vt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(it=i.RG8UI),G===i.UNSIGNED_SHORT&&(it=i.RG16UI),G===i.UNSIGNED_INT&&(it=i.RG32UI),G===i.BYTE&&(it=i.RG8I),G===i.SHORT&&(it=i.RG16I),G===i.INT&&(it=i.RG32I)),_===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(it=i.RGB8UI),G===i.UNSIGNED_SHORT&&(it=i.RGB16UI),G===i.UNSIGNED_INT&&(it=i.RGB32UI),G===i.BYTE&&(it=i.RGB8I),G===i.SHORT&&(it=i.RGB16I),G===i.INT&&(it=i.RGB32I)),_===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),G===i.UNSIGNED_INT&&(it=i.RGBA32UI),G===i.BYTE&&(it=i.RGBA8I),G===i.SHORT&&(it=i.RGBA16I),G===i.INT&&(it=i.RGBA32I)),_===i.RGB&&(G===i.UNSIGNED_SHORT&&vt&&(it=vt.RGB16_EXT),G===i.SHORT&&vt&&(it=vt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),_===i.RGBA){let st=ht?hr:ve.getTransfer(at);G===i.FLOAT&&(it=i.RGBA32F),G===i.HALF_FLOAT&&(it=i.RGBA16F),G===i.UNSIGNED_BYTE&&(it=st===Ce?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&vt&&(it=vt.RGBA16_EXT),G===i.SHORT&&vt&&(it=vt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(C,_){let G;return C?_===null||_===Vn||_===ts?G=i.DEPTH24_STENCIL8:_===Ln?G=i.DEPTH32F_STENCIL8:_===ks&&(G=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Vn||_===ts?G=i.DEPTH_COMPONENT24:_===Ln?G=i.DEPTH_COMPONENT32F:_===ks&&(G=i.DEPTH_COMPONENT16),G}function w(C,_){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==an&&C.minFilter!==Qe?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function F(C){let _=new WeakRef(C);n.get(C).__ref=_,g.add(_),y.register(C,_,_)}function I(C){let _=n.get(C).__ref;_!==void 0&&(g.delete(_),y.unregister(_))}function D(C){J(C.target)}function H(C){R(C.target)}function J(C){C.removeEventListener("dispose",D),I(C),U(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function R(C){C.removeEventListener("dispose",H),I(C),q(C)}function O(){for(let C of g){let _=C.deref();_!==void 0&&(_.isRenderTarget===!0?R(_):J(_))}g.clear(),f.clear()}function U(C){let _=n.get(C);if(_.__webglInit===void 0)return;let G=C.source,ft=d.get(G);if(ft){let at=ft[_.__cacheKey];at.usedTimes--,at.usedTimes===0&&B(C),Object.keys(ft).length===0&&d.delete(G)}n.remove(C)}function B(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let G=C.source,ft=d.get(G);delete ft[_.__cacheKey],a.memory.textures--}function q(C){let _=n.get(C);_.__depthDisposeCallback&&_.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&J(G),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(_.__webglFramebuffer[at]))for(let ht=0;ht<_.__webglFramebuffer[at].length;ht++)i.deleteFramebuffer(_.__webglFramebuffer[at][ht]);else i.deleteFramebuffer(_.__webglFramebuffer[at]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[at])}else{if(Array.isArray(_.__webglFramebuffer))for(let at=0;at<_.__webglFramebuffer.length;at++)i.deleteFramebuffer(_.__webglFramebuffer[at]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let at=0;at<_.__webglColorRenderbuffer.length;at++)_.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[at]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ft=C.textures;for(let at=0,ht=ft.length;at<ht;at++){let vt=n.get(ft[at]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(ft[at])}n.remove(C)}let z=0;function Z(){z=0}function Q(){return z}function j(C){z=C}function ut(){let C=z;return C>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function k(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.mipmapsAutoUpdate),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function ot(C,_){let G=n.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ft=C.image;if(ft===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(G,C,_);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+_)}function pt(C,_){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){lt(G,C,_);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+_)}function Lt(C,_){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){lt(G,C,_);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+_)}function ct(C,_){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Dt(G,C,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+_)}let Vt={[Es]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},he={[an]:i.NEAREST,[Gh]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},zt={[Yh]:i.NEVER,[Ql]:i.ALWAYS,[qh]:i.LESS,[Kl]:i.LEQUAL,[Zh]:i.EQUAL,[jl]:i.GEQUAL,[Jh]:i.GREATER,[Kh]:i.NOTEQUAL};function de(C,_){if(_.type===Ln&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Qe||_.magFilter===ro||_.magFilter===Ir||_.magFilter===En||_.minFilter===Qe||_.minFilter===ro||_.minFilter===Ir||_.minFilter===En)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Vt[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Vt[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Vt[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,he[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,he[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,zt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===an||_.minFilter!==Ir&&_.minFilter!==En||_.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function mt(C,_){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",D),F(_));let ft=_.source,at=d.get(ft);at===void 0&&(at={},d.set(ft,at));let ht=k(_);if(ht!==C.__cacheKey){at[ht]===void 0&&(at[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),at[ht].usedTimes++;let vt=at[C.__cacheKey];vt!==void 0&&(at[C.__cacheKey].usedTimes--,vt.usedTimes===0&&B(_)),C.__cacheKey=ht,C.__webglTexture=at[ht].texture}return G}function It(C,_,G){return Math.floor(Math.floor(C/G)/_)}function kt(C,_,G,ft){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,G,ft,_.data);else{ht.sort((P,rt)=>P.start-rt.start);let vt=0;for(let P=1;P<ht.length;P++){let rt=ht[vt],tt=ht[P],Mt=rt.start+rt.count,dt=It(tt.start,_.width,4),yt=It(rt.start,_.width,4);tt.start<=Mt+1&&dt===yt&&It(tt.start+tt.count-1,_.width,4)===dt?rt.count=Math.max(rt.count,tt.start+tt.count-rt.start):(++vt,ht[vt]=tt)}ht.length=vt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let P=0,rt=ht.length;P<rt;P++){let tt=ht[P],Mt=Math.floor(tt.start/4),dt=Math.ceil(tt.count/4),yt=Mt%_.width,wt=Math.floor(Mt/_.width),ne=dt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,yt,wt,ne,gt,G,ft,_.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function lt(C,_,G){let ft=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ft=i.TEXTURE_3D);let at=mt(C,_),ht=_.source;e.bindTexture(ft,C.__webglTexture,i.TEXTURE0+G);let vt=n.get(ht);if(ht.version!==vt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let gt=ve.getPrimaries(ve.workingColorSpace),Xt=_.colorSpace===yi?null:ve.getPrimaries(_.colorSpace),ie=_.colorSpace===yi||gt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let st=M(_.image,!1,s.maxTextureSize);st=Ht(_,st);let _t=r.convert(_.format,_.colorSpace),P=r.convert(_.type),rt=E(_.internalFormat,_t,P,_.normalized,_.colorSpace,_.isVideoTexture);de(ft,_);let tt,Mt=_.mipmaps,dt=_.isVideoTexture!==!0,yt=vt.__version===void 0||at===!0,wt=ht.dataReady,ne=w(_,st);if(_.isDepthTexture)rt=x(_.format===_i,_.type),yt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,rt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,_t,P,null));else if(_.isDataTexture)if(Mt.length>0){dt&&yt&&e.texStorage2D(i.TEXTURE_2D,ne,rt,Mt[0].width,Mt[0].height);for(let gt=0,Xt=Mt.length;gt<Xt;gt++)tt=Mt[gt],dt?wt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,tt.width,tt.height,_t,P,tt.data):e.texImage2D(i.TEXTURE_2D,gt,rt,tt.width,tt.height,0,_t,P,tt.data);_.generateMipmaps=!1}else dt?(yt&&e.texStorage2D(i.TEXTURE_2D,ne,rt,st.width,st.height),wt&&kt(_,st,_t,P)):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,_t,P,st.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){dt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,rt,Mt[0].width,Mt[0].height,st.depth);for(let gt=0,Xt=Mt.length;gt<Xt;gt++)if(tt=Mt[gt],_.format!==Hn)if(_t!==null)if(dt){if(wt)if(_.layerUpdates.size>0){let ie=oc(tt.width,tt.height,_.format,_.type);for(let Tt of _.layerUpdates){let Ae=tt.data.subarray(Tt*ie/tt.data.BYTES_PER_ELEMENT,(Tt+1)*ie/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Tt,tt.width,tt.height,1,_t,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,tt.width,tt.height,st.depth,_t,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,rt,tt.width,tt.height,st.depth,0,tt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,tt.width,tt.height,st.depth,_t,P,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,rt,tt.width,tt.height,st.depth,0,_t,P,tt.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{dt&&yt&&e.texStorage2D(i.TEXTURE_2D,ne,rt,Mt[0].width,Mt[0].height);for(let gt=0,Xt=Mt.length;gt<Xt;gt++)tt=Mt[gt],_.format!==Hn?_t!==null?dt?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,tt.width,tt.height,_t,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,rt,tt.width,tt.height,0,tt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?wt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,tt.width,tt.height,_t,P,tt.data):e.texImage2D(i.TEXTURE_2D,gt,rt,tt.width,tt.height,0,_t,P,tt.data)}else if(_.isDataArrayTexture)if(dt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,rt,st.width,st.height,st.depth),wt)if(_.layerUpdates.size>0){let gt=oc(st.width,st.height,_.format,_.type);for(let Xt of _.layerUpdates){let ie=st.data.subarray(Xt*gt/st.data.BYTES_PER_ELEMENT,(Xt+1)*gt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,st.width,st.height,1,_t,P,ie)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,P,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,st.width,st.height,st.depth,0,_t,P,st.data);else if(_.isData3DTexture)dt?(yt&&e.texStorage3D(i.TEXTURE_3D,ne,rt,st.width,st.height,st.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,P,st.data)):e.texImage3D(i.TEXTURE_3D,0,rt,st.width,st.height,st.depth,0,_t,P,st.data);else if(_.isFramebufferTexture){if(yt)if(dt)e.texStorage2D(i.TEXTURE_2D,ne,rt,st.width,st.height);else{let gt=st.width,Xt=st.height;for(let ie=0;ie<ne;ie++)e.texImage2D(i.TEXTURE_2D,ie,rt,gt,Xt,0,_t,P,null),gt>>=1,Xt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let gt=i.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),st.parentNode!==gt){gt.appendChild(st),f.add(_),gt.onpaint=Xt=>{let ie=Xt.changedElements;for(let Tt of f)ie.includes(Tt.image)&&(Tt.needsUpdate=!0)},gt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{let ie=i.RGBA,Tt=i.RGBA,Ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Tt,Ae,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(dt&&yt){let gt=Jt(Mt[0]);e.texStorage2D(i.TEXTURE_2D,ne,rt,gt.width,gt.height)}for(let gt=0,Xt=Mt.length;gt<Xt;gt++)tt=Mt[gt],dt?wt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,_t,P,tt):e.texImage2D(i.TEXTURE_2D,gt,rt,_t,P,tt);_.generateMipmaps=!1}else if(dt){if(yt){let gt=Jt(st);e.texStorage2D(i.TEXTURE_2D,ne,rt,gt.width,gt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,P,st)}else e.texImage2D(i.TEXTURE_2D,0,rt,_t,P,st);b(_)&&_.mipmapsAutoUpdate===!0&&A(ft),vt.__version=ht.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Dt(C,_,G){if(_.image.length!==6)return;let ft=mt(C,_),at=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let ht=n.get(at);if(at.version!==ht.__version||ft===!0){e.activeTexture(i.TEXTURE0+G);let vt=ve.getPrimaries(ve.workingColorSpace),it=_.colorSpace===yi?null:ve.getPrimaries(_.colorSpace),st=_.colorSpace===yi||vt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let _t=_.isCompressedTexture||_.image[0].isCompressedTexture,P=_.image[0]&&_.image[0].isDataTexture,rt=[];for(let Tt=0;Tt<6;Tt++)!_t&&!P?rt[Tt]=M(_.image[Tt],!0,s.maxCubemapSize):rt[Tt]=P?_.image[Tt].image:_.image[Tt],rt[Tt]=Ht(_,rt[Tt]);let tt=rt[0],Mt=r.convert(_.format,_.colorSpace),dt=r.convert(_.type),yt=E(_.internalFormat,Mt,dt,_.normalized,_.colorSpace),wt=_.isVideoTexture!==!0,ne=ht.__version===void 0||ft===!0,gt=at.dataReady,Xt=w(_,tt);de(i.TEXTURE_CUBE_MAP,_);let ie;if(_.isDepthTexture){if(yt=x(_.format===_i,_.type),ne)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,tt.width,tt.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,tt.width,tt.height,0,Mt,dt,null)}else if(_t){wt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,yt,tt.width,tt.height);for(let Tt=0;Tt<6;Tt++){ie=rt[Tt].mipmaps;for(let Ae=0;Ae<ie.length;Ae++){let qe=ie[Ae];_.format!==Hn?Mt!==null?wt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae,0,0,qe.width,qe.height,Mt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae,yt,qe.width,qe.height,0,qe.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae,0,0,qe.width,qe.height,Mt,dt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae,yt,qe.width,qe.height,0,Mt,dt,qe.data)}}}else{if(ie=_.mipmaps,wt&&ne){ie.length>0&&Xt++;let Tt=Jt(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,yt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(P){wt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,rt[Tt].width,rt[Tt].height,Mt,dt,rt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,rt[Tt].width,rt[Tt].height,0,Mt,dt,rt[Tt].data);for(let Ae=0;Ae<ie.length;Ae++){let Rn=ie[Ae].image[Tt].image;wt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae+1,0,0,Rn.width,Rn.height,Mt,dt,Rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae+1,yt,Rn.width,Rn.height,0,Mt,dt,Rn.data)}}else{wt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Mt,dt,rt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,Mt,dt,rt[Tt]);for(let Ae=0;Ae<ie.length;Ae++){let qe=ie[Ae];wt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae+1,0,0,Mt,dt,qe.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ae+1,yt,Mt,dt,qe.image[Tt])}}}b(_)&&_.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),ht.__version=at.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Bt(C,_,G,ft,at,ht){let vt=r.convert(G.format,G.colorSpace),it=r.convert(G.type),st=E(G.internalFormat,vt,it,G.normalized,G.colorSpace),_t=n.get(_),P=n.get(G);if(P.__renderTarget=_,!_t.__hasExternalTextures){let rt=Math.max(1,_.width>>ht),tt=Math.max(1,_.height>>ht);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,ht,st,rt,tt,_.depth,0,vt,it,null):e.texImage2D(at,ht,st,rt,tt,0,vt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),At(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,at,P.__webglTexture,0,Ee(_)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,at,P.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(C,_,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let ft=_.depthTexture,at=ft&&ft.isDepthTexture?ft.type:null,ht=x(_.stencilBuffer,at),vt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(_),ht,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(_),ht,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ht,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,C)}else{let ft=_.textures;for(let at=0;at<ft.length;at++){let ht=ft[at],vt=r.convert(ht.format,ht.colorSpace),it=r.convert(ht.type),st=E(ht.internalFormat,vt,it,ht.normalized,ht.colorSpace);At(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(_),st,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(_),st,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,st,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(C,_,G){let ft=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(_.depthTexture);at.__renderTarget=_;let ht=ft?_.depthTexture.image[0]:_.depthTexture.image;(!at.__webglTexture||ht.width!==_.width||ht.height!==_.height)&&(ht.width=_.width,ht.height=_.height,_.depthTexture.needsUpdate=!0),ft?ct(_.depthTexture,0):ot(_.depthTexture,0);let vt=at.__webglTexture,it=Ee(_),st=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,_t=_.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===mi)At(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,st,vt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,_t,st,vt,0);else if(_.depthTexture.format===_i)At(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,st,vt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,_t,st,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(C){let _=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let ft=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ft){let at=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ft.removeEventListener("dispose",at)};ft.addEventListener("dispose",at),_.__depthDisposeCallback=at}_.__boundDepthTexture=ft}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(G)for(let ft=0;ft<6;ft++)me(_.__webglFramebuffer[ft],C,ft);else C.texture.mipmaps.length>0?me(_.__webglFramebuffer[0],C,0):me(_.__webglFramebuffer,C,0);else if(G){_.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ft]),_.__webglDepthbuffer[ft]===void 0)_.__webglDepthbuffer[ft]=i.createRenderbuffer(),Fe(_.__webglDepthbuffer[ft],C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=_.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Fe(_.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(C,_,G){let ft=n.get(C);_!==void 0&&Bt(ft.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ee(C)}function Ke(C){let _=C.texture,G=n.get(C),ft=n.get(_);C.addEventListener("dispose",H),F(C);let at=C.textures,ht=C.isWebGLCubeRenderTarget===!0,vt=at.length>1;if(vt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=_.version,a.memory.textures++),ht){G.__webglFramebuffer=[];for(let it=0;it<6;it++)if(_.mipmaps.length>0){G.__webglFramebuffer[it]=[];for(let st=0;st<_.mipmaps.length;st++)G.__webglFramebuffer[it][st]=i.createFramebuffer()}else G.__webglFramebuffer[it]=i.createFramebuffer()}else{if(_.mipmaps.length>0){G.__webglFramebuffer=[];for(let it=0;it<_.mipmaps.length;it++)G.__webglFramebuffer[it]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(vt)for(let it=0,st=at.length;it<st;it++){let _t=n.get(at[it]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&At(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let it=0;it<at.length;it++){let st=at[it];G.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[it]);let _t=r.convert(st.format,st.colorSpace),P=r.convert(st.type),rt=E(st.internalFormat,_t,P,st.normalized,st.colorSpace,C.isXRRenderTarget===!0),tt=Ee(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,rt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,G.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),de(i.TEXTURE_CUBE_MAP,_);for(let it=0;it<6;it++)if(_.mipmaps.length>0)for(let st=0;st<_.mipmaps.length;st++)Bt(G.__webglFramebuffer[it][st],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else Bt(G.__webglFramebuffer[it],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);b(_)?A(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let it=0,st=at.length;it<st;it++){let _t=at[it],P=n.get(_t),rt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,P.__webglTexture),de(rt,_t),Bt(G.__webglFramebuffer,C,_t,i.COLOR_ATTACHMENT0+it,rt,0),b(_t)&&A(rt)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ft.__webglTexture),de(it,_),_.mipmaps.length>0)for(let st=0;st<_.mipmaps.length;st++)Bt(G.__webglFramebuffer[st],C,_,i.COLOR_ATTACHMENT0,it,st);else Bt(G.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,it,0);b(_)?A(it):_.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ee(C)}function N(C){let _=C.textures;for(let G=0,ft=_.length;G<ft;G++){let at=_[G];if(b(at)&&at.mipmapsAutoUpdate===!0){let ht=S(C),vt=n.get(at).__webglTexture;e.bindTexture(ht,vt),A(ht),e.unbindTexture()}}}let Pe=[];function be(C){if(C.samples>0){if(At(C)===!1){let _=C.textures,G=C.width,ft=C.height,at=i.COLOR_BUFFER_BIT,ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(C),it=_.length>1;if(it)for(let _t=0;_t<_.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<_.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let P=n.get(_[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,G,ft,0,0,G,ft,at,i.NEAREST),l===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Pe.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let _t=0;_t<_.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let P=n.get(_[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ee(C){return Math.min(s.maxSamples,C.samples)}function At(C){let _=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ke(C){let _=a.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function Ht(C,_){let G=C.colorSpace,ft=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==cr&&G!==yi&&(ve.getTransfer(G)===Ce?(ft!==Hn||at!==_n)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",G)),_}function Jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=Z,this.getTextureUnits=Q,this.setTextureUnits=j,this.setTexture2D=ot,this.setTexture2DArray=pt,this.setTexture3D=Lt,this.setTextureCube=ct,this.rebindTextures=_e,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=At,this.dispose=O}function ex(i,t){function e(n,s=yi){let r,a=ve.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===ao)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===Jl)return i.RGB;if(n===Hn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===Fi)return i.RED;if(n===co)return i.RED_INTEGER;if(n===ni)return i.RG;if(n===ho)return i.RG_INTEGER;if(n===uo)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Nr||n===Ur)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===vo||n===_o||n===yo||n===Mo||n===Fr||n===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xo||n===vo)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_o)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yo)return r.COMPRESSED_R11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bo||n===Ao||n===wo||n===To||n===Eo||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Bo||n===zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ko||n===Vo||n===Or||n===Go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ix=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:nx,fragmentShader:ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new Mc,p={},M=e.getContextAttributes(),b=null,A=null,S=[],E=[],x=new Qt,w=null,F=null,I=new gn;I.viewport=new Ve;let D=new gn;D.viewport=new Ve;let H=[I,D],J=new eo,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ot=S[k];return ot===void 0&&(ot=new Ds,S[k]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(k){let ot=S[k];return ot===void 0&&(ot=new Ds,S[k]=ot),ot.getGripSpace()},this.getHand=function(k){let ot=S[k];return ot===void 0&&(ot=new Ds,S[k]=ot),ot.getHandSpace()};function U(k){let ot=E.indexOf(k.inputSource);if(ot===-1)return;let pt=S[ot];pt!==void 0&&(pt.update(k.inputSource,k.frame,c||a),pt.dispatchEvent({type:k.type,data:k.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let k=0;k<S.length;k++){let ot=E[k];ot!==null&&(E[k]=null,S[k].disconnect(ot))}R=null,O=null,m.reset();for(let k in p)delete p[k];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,A=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),F!==null){let k=F.camera;k.fov=F.fov,k.zoom=F.zoom,k.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Lt=null,ct=null;M.depth&&(ct=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=M.stencil?_i:mi,Lt=M.stencil?ts:Vn);let Vt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new An(u.textureWidth,u.textureHeight,{format:Hn,type:_n,depthTexture:new vi(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new An(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(k){for(let ot=0;ot<k.removed.length;ot++){let pt=k.removed[ot],Lt=E.indexOf(pt);Lt>=0&&(E[Lt]=null,S[Lt].disconnect(pt))}for(let ot=0;ot<k.added.length;ot++){let pt=k.added[ot],Lt=E.indexOf(pt);if(Lt===-1){for(let Vt=0;Vt<S.length;Vt++)if(Vt>=E.length){E.push(pt),Lt=Vt;break}else if(E[Vt]===null){E[Vt]=pt,Lt=Vt;break}if(Lt===-1)break}let ct=S[Lt];ct&&ct.connect(pt)}}function z(k,ot){ot===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ot.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ot=k.near,pt=k.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),J.near=D.near=I.near=ot,J.far=D.far=I.far=pt,(R!==J.near||O!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),R=J.near,O=J.far),J.layers.mask=k.layers.mask|6,I.layers.mask=J.layers.mask&-5,D.layers.mask=J.layers.mask&-3;let Lt=k.parent,ct=J.cameras;z(J,Lt);for(let Vt=0;Vt<ct.length;Vt++)z(ct[Vt],Lt);J.projectionMatrix.copy(I.projectionMatrix),J.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&k.isPerspectiveCamera&&(F={camera:k,fov:k.fov,zoom:k.zoom}),Z(k,J,Lt)};function Z(k,ot,pt){pt===null?k.matrix.copy(ot.matrixWorld):(k.matrix.copy(pt.matrixWorld),k.matrix.invert(),k.matrix.multiply(ot.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ot.projectionMatrix),k.projectionMatrixInverse.copy(ot.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ps*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(J)},this.getCameraTexture=function(k){return p[k]};let Q=null;function j(k,ot){if(h=ot.getViewerPose(c||a),g=ot,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let Lt=!1;pt.length!==J.cameras.length&&(J.cameras.length=0,Lt=!0);for(let zt=0;zt<pt.length;zt++){let de=pt[zt],mt=null;if(d!==null)mt=d.getViewport(de);else{let kt=f.getViewSubImage(u,de);mt=kt.viewport,zt===0&&(t.setRenderTargetTextures(A,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(A))}let It=H[zt];It===void 0&&(It=new gn,It.layers.enable(zt),It.viewport=new Ve,H[zt]=It),It.matrix.fromArray(de.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(de.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(mt.x,mt.y,mt.width,mt.height),zt===0&&(J.matrix.copy(It.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Lt===!0&&J.cameras.push(It)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let zt=f.getDepthInformation(pt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(ct&&ct.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let zt=0;zt<pt.length;zt++){let de=pt[zt].camera;if(de){let mt=p[de];mt||(mt=new Mr,p[de]=mt);let It=f.getCameraImage(de);mt.sourceTexture=It}}}}for(let pt=0;pt<S.length;pt++){let Lt=E[pt],ct=S[pt];Lt!==null&&ct!==void 0&&ct.update(Lt,ot,c||a)}Q&&Q(k,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let ut=new Ru;ut.setAnimationLoop(j),this.setAnimationLoop=function(k){Q=k},this.dispose=function(){}}},sx=new Se,zu=new te;zu.set(-1,0,0,0,1,0,0,0,1);function rx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,A)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,A=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler(A)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ax(i,t,e,n){let s={},r={};function a(M,b){let A=b.program;n.uniformBlockBinding(M,A,s[M.id])}function o(M,b){let A=s[M.id];A===void 0&&(g(M),A=l(M),s[M.id]=A,M.addEventListener("dispose",m));let S=b.program;n.updateUBOMapping(M,S);let E=t.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let b=i.createBuffer(),A=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],A=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,x=A.length;E<x;E++){let w=A[E];if(Array.isArray(w))for(let F=0,I=w.length;F<I;F++)h(w[F],E,F,S);else h(w,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,A,S){if(u(M,b,A,S)===!0){let E=M.__offset,x=M.value;if(Array.isArray(x)){let w=0;for(let F=0;F<x.length;F++){let I=x[F],D=y(I,!0);f(I,M.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function f(M,b,A){typeof M=="number"||typeof M=="boolean"?b[A]=M:M.isMatrix3?(b[A]=M.elements[0],b[A+1]=M.elements[1],b[A+2]=M.elements[2],b[A+3]=0,b[A+4]=M.elements[3],b[A+5]=M.elements[4],b[A+6]=M.elements[5],b[A+7]=0,b[A+8]=M.elements[6],b[A+9]=M.elements[7],b[A+10]=M.elements[8],b[A+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-A),A):M.toArray(b,A)}function u(M,b,A,S){let E=M.value,x=b+"_"+A;if(Array.isArray(E)){S[x]===void 0&&(S[x]=[]);let w=S[x],F=!1;for(let I=0;I<E.length;I++)d(E[I],w,I)===!0&&(F=!0);return F}return d(E,S,x)}function d(M,b,A){if(b[A]===void 0)return typeof M=="number"||typeof M=="boolean"?b[A]=M:ArrayBuffer.isView(M)?b[A]=M.slice():b[A]=M.clone(),!0;{let S=b[A];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return b[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function g(M){let b=M.uniforms,A=0,S=16;for(let x=0,w=b.length;x<w;x++){let F=Array.isArray(b[x])?b[x]:[b[x]];for(let I=0,D=F.length;I<D;I++){let H=F[I],J=Array.isArray(H.value)?H.value:[H.value],R=Array.isArray(b[x])||Array.isArray(H.value),O=A;for(let B=0,q=J.length;B<q;B++){let z=J[B],Z=y(z,R),Q=A%S,j=Q%Z.boundary,ut=Q+j;A+=j,ut!==0&&S-ut<Z.storage&&(A+=S-ut),B===0&&(O=A),A+=Z.storage}let U=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new U((A-O)/Float32Array.BYTES_PER_ELEMENT),H.__offset=O}}let E=A%S;return E>0&&(A+=S-E),M.__size=A,M.__cache={},this}function y(M,b){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(M){let b=M.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var ox=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function lx(){return ii===null&&(ii=new xi(ox,16,16,ni,Gn),ii.name="DFG_LUT",ii.minFilter=Qe,ii.magFilter=Qe,ii.wrapS=Kn,ii.wrapT=Kn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Yo=class{constructor(t={}){let{canvas:e=Qh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=_n}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=d,m=new Set([uo,ho,co]),p=new Set([_n,Vn,ks,ts,oo,lo]),M=new Uint32Array(4),b=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},S=null,E=null,x=[],w=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,H=null,J=null,R=null,O=null;this._outputColorSpace=bn;let U=0,B=0,q=null,z=-1,Z=null,Q=new Ve,j=new Ve,ut=null,k=new Yt(0),ot=0,pt=e.width,Lt=e.height,ct=1,Vt=null,he=null,zt=new Ve(0,0,pt,Lt),de=new Ve(0,0,pt,Lt),mt=!1,It=new Ri,kt=new za,lt=!1,Dt=!1,Bt=new Se,Fe=new V,me=new Ve,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ke(){return q===null?ct:1}let N=n;function Pe(v,L){return e.getContext(v,L)}let be,Ee,At,ke,Ht,Jt,C,_,G,ft,at,ht,vt,it,st,_t,P,rt,tt,Mt,dt,yt,wt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),N===null){let L="webgl2";if(N=Pe(L,v),N===null)throw Pe(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(v){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),$t("WebGLRenderer: "+v.message),v}function ne(){be=new _g(N),be.init(),dt=new ex(N,be),Ee=new lg(N,be,t,dt),At=new $0(N,be),Ee.reversedDepthBuffer&&u&&At.buffers.depth.setReversed(!0),J=N.createFramebuffer(),R=N.createFramebuffer(),O=N.createFramebuffer(),ke=new Sg(N),Ht=new z0,Jt=new tx(N,be,At,Ht,Ee,dt,ke),C=new vg(I),_=new Ad(N),yt=new ag(N,_),G=new yg(N,_,ke,yt),ft=new Ag(N,G,_,yt,ke),rt=new bg(N,Ee,Jt),st=new cg(Ht),at=new B0(I,C,be,Ee,yt,st),ht=new rx(I,Ht),vt=new V0,it=new q0(be),P=new rg(I,C,At,ft,g,l),_t=new Q0(I,ft,Ee),wt=new ax(N,ke,Ee,At),tt=new og(N,be,ke),Mt=new Mg(N,be,ke),ke.programs=at.programs,I.capabilities=Ee,I.extensions=be,I.properties=Ht,I.renderLists=vt,I.shadowMap=_t,I.state=At,I.info=ke}y!==_n&&(F=new Tg(y,e.width,e.height,o,s,r));let gt=new Sc(I,N);this.xr=gt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=be.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=be.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(v){v!==void 0&&(ct=v,this.setSize(pt,Lt,!1))},this.getSize=function(v){return v.set(pt,Lt)},this.setSize=function(v,L,K=!0){if(gt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=v,Lt=L,e.width=Math.floor(v*ct),e.height=Math.floor(L*ct),K===!0&&(e.style.width=v+"px",e.style.height=L+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(pt*ct,Lt*ct).floor()},this.setDrawingBufferSize=function(v,L,K){pt=v,Lt=L,ct=K,e.width=Math.floor(v*K),e.height=Math.floor(L*K),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(y===_n){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Q)},this.getViewport=function(v){return v.copy(zt)},this.setViewport=function(v,L,K,W){v.isVector4?zt.set(v.x,v.y,v.z,v.w):zt.set(v,L,K,W),At.viewport(Q.copy(zt).multiplyScalar(Ke()).round())},this.getScissor=function(v){return v.copy(de)},this.setScissor=function(v,L,K,W){v.isVector4?de.set(v.x,v.y,v.z,v.w):de.set(v,L,K,W),At.scissor(j.copy(de).multiplyScalar(Ke()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(v){At.setScissorTest(mt=v)},this.setOpaqueSort=function(v){Vt=v},this.setTransparentSort=function(v){he=v},this.getClearColor=function(v){return v.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,K=!0){let W=0;if(v){let Y=!1;if(q!==null){let St=q.texture.format;Y=m.has(St)}if(Y){let St=q.texture.type,Rt=p.has(St),bt=P.getClearColor(),Et=P.getClearAlpha(),Ft=bt.r,Kt=bt.g,se=bt.b;Rt?(M[0]=Ft,M[1]=Kt,M[2]=se,M[3]=Et,N.clearBufferuiv(N.COLOR,0,M)):(b[0]=Ft,b[1]=Kt,b[2]=se,b[3]=Et,N.clearBufferiv(N.COLOR,0,b))}else W|=N.COLOR_BUFFER_BIT}L&&(W|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),H=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),P.dispose(),vt.dispose(),it.dispose(),Jt.dispose(),Ht.dispose(),C.dispose(),ft.dispose(),G.dispose(),yt.dispose(),wt.dispose(),at.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",os),gt.removeEventListener("sessionend",Zr),qn.stop()};function Xt(v){v.preventDefault(),tc("WebGLRenderer: Context Lost."),D=!0}function ie(){tc("WebGLRenderer: Context Restored."),D=!1;let v=ke.autoReset,L=_t.enabled,K=_t.autoUpdate,W=_t.needsUpdate,Y=_t.type;ne(),ke.autoReset=v,_t.enabled=L,_t.autoUpdate=K,_t.needsUpdate=W,_t.type=Y}function Tt(v){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ae(v){let L=v.target;L.removeEventListener("dispose",Ae),qe(L)}function qe(v){Rn(v),Ht.remove(v)}function Rn(v){let L=Ht.get(v).programs;L!==void 0&&(L.forEach(function(K){at.releaseProgram(K)}),v.isShaderMaterial&&at.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,K,W,Y,St){L===null&&(L=ee);let Rt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,bt=el(v,L,K,W,Y);At.setMaterial(W,Rt);let Et=K.index,Ft=1;if(W.wireframe===!0){if(Et=G.getWireframeAttribute(K),Et===void 0)return;Ft=2}let Kt=K.drawRange,se=K.attributes.position,Nt=Kt.start*Ft,le=(Kt.start+Kt.count)*Ft;St!==null&&(Nt=Math.max(Nt,St.start*Ft),le=Math.min(le,(St.start+St.count)*Ft)),Et!==null?(Nt=Math.max(Nt,0),le=Math.min(le,Et.count)):se!=null&&(Nt=Math.max(Nt,0),le=Math.min(le,se.count));let He=le-Nt;if(He<0||He===1/0)return;yt.setup(Y,W,bt,K,Et);let ge,xe=tt;if(Et!==null&&(ge=_.get(Et),xe=Mt,xe.setIndex(ge)),Y.isMesh)W.wireframe===!0?(At.setLineWidth(W.wireframeLinewidth*Ke()),xe.setMode(N.LINES)):xe.setMode(N.TRIANGLES);else if(Y.isLine){let Ie=W.linewidth;Ie===void 0&&(Ie=1),At.setLineWidth(Ie*Ke()),Y.isLineSegments?xe.setMode(N.LINES):Y.isLineLoop?xe.setMode(N.LINE_LOOP):xe.setMode(N.LINE_STRIP)}else Y.isPoints?xe.setMode(N.POINTS):Y.isSprite&&xe.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(be.get("WEBGL_multi_draw"))xe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ie=Y._multiDrawStarts,Ot=Y._multiDrawCounts,Le=Y._multiDrawCount,ye=Et?_.get(Et).bytesPerElement:1,T=Ht.get(W).currentProgram.getUniforms();for(let et=0;et<Le;et++)T.setValue(N,"_gl_DrawID",et),xe.render(Ie[et]/ye,Ot[et])}else if(Y.isInstancedMesh)xe.renderInstances(Nt,He,Y.count);else if(K.isInstancedBufferGeometry){let Ie=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ot=Math.min(K.instanceCount,Ie);xe.renderInstances(Nt,He,Ot)}else xe.render(Nt,He)};function Yr(v,L,K,W){H!==null&&v.isNodeMaterial&&H.setObject(W,v),lt===!0&&st.setState(v,K,!1),v.transparent===!0&&v.side===Xe&&v.forceSinglePass===!1?(v.side=Je,v.needsUpdate=!0,Zn(v,L,W),v.side=Ui,v.needsUpdate=!0,Zn(v,L,W),v.side=Xe):Zn(v,L,W)}this.compile=function(v,L,K=null){K===null&&(K=v),H!==null&&H.renderStart(v,L,K),E=it.get(K),E.init(L),w.push(E),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(L.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),v!==K&&v.traverseVisible(function(Y){Y.isLight&&Y.layers.test(L.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),Dt=this.localClippingEnabled,lt=st.init(this.clippingPlanes,Dt),lt===!0&&st.setGlobalState(this.clippingPlanes,L),H!==null&&_t.render(E.state.shadowsArray,K,L);let W=new Set;return v.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let St=Y.material;if(St)if(Array.isArray(St))for(let Rt=0;Rt<St.length;Rt++){let bt=St[Rt];Yr(bt,K,L,Y),W.add(bt)}else Yr(St,K,L,Y),W.add(St)}),E=w.pop(),H!==null&&H.renderEnd(),W},this.compileAsync=function(v,L,K=null){let W=this.compile(v,L,K);return new Promise(Y=>{function St(){if(W.forEach(function(Rt){let Et=Ht.get(Rt).currentProgram;(Et===void 0||Et.isReady())&&W.delete(Rt)}),W.size===0){Y(v);return}setTimeout(St,10)}be.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Oi=null;function qr(v){Oi&&Oi(v)}function os(){qn.stop()}function Zr(){qn.start()}let qn=new Ru;qn.setAnimationLoop(qr),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(v){Oi=v,gt.setAnimationLoop(v),v===null?qn.stop():qn.start()},gt.addEventListener("sessionstart",os),gt.addEventListener("sessionend",Zr),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(v,L);let K=gt.enabled===!0&&gt.isPresenting===!0,W=F!==null&&(q===null||K)&&F.begin(I,q);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(L),L=gt.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,L,q),E=it.get(v,w.length),E.init(L),E.state.textureUnits=Jt.getTextureUnits(),w.push(E),Bt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?kt.setFromArrayCamera(L):It.setFromProjectionMatrix(Bt,In,L.reversedDepth),Dt=this.localClippingEnabled,lt=st.init(this.clippingPlanes,Dt),S=vt.get(v,x.length),S.init(),x.push(S),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Rt=I.xr.getDepthSensingMesh();Rt!==null&&Zs(Rt,L,-1/0,I.sortObjects)}Zs(v,L,0,I.sortObjects),S.finish(),H!==null&&H.updateLights(E.state.lightsArray),I.sortObjects===!0&&S.sort(Vt,he),_e=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,_e&&P.addToRenderList(S,v),this.info.autoReset===!0&&this.info.reset(),lt===!0&&st.beginShadows();let Y=E.state.shadowsArray;if(_t.render(Y,v,L),lt===!0&&st.endShadows(),(W&&F.hasRenderPass())===!1){let Rt=S.opaque,bt=S.transmissive;if(E.setupLights(),L.isArrayCamera){let Et=L.cameras;if(bt.length>0)for(let Ft=0,Kt=Et.length;Ft<Kt;Ft++){let se=Et[Ft];Js(Rt,bt,v,se)}_e&&P.render(v);for(let Ft=0,Kt=Et.length;Ft<Kt;Ft++){let se=Et[Ft];ls(S,v,se,se.viewport)}}else bt.length>0&&Js(Rt,bt,v,L),_e&&P.render(v),ls(S,v,L)}q!==null&&B===0&&(Jt.updateMultisampleRenderTarget(q),Jt.updateRenderTargetMipmap(q)),W&&F.end(I),v.isScene===!0&&v.onAfterRender(I,v,L),yt.resetDefaultState(),z=-1,Z=null,w.pop(),w.length>0?(E=w[w.length-1],Jt.setTextureUnits(E.state.textureUnits),lt===!0&&st.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,H!==null&&H.renderEnd()};function Zs(v,L,K,W){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)K=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Rt=L.isArrayCamera?kt:It;if(!v.frustumCulled||v.intersectsFrustum(Rt)){W&&me.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Bt);let bt=ft.update(v),Et=v.material;Et.visible&&S.push(v,bt,Et,K,me.z,null,L)}}else if(v.isMesh||v.isLine||v.isPoints){let Rt=L.isArrayCamera?kt:It;if(!v.frustumCulled||v.intersectsFrustum(Rt)){let bt=ft.update(v),Et=v.material;if(W&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),me.copy(v.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),me.copy(bt.boundingSphere.center)),me.applyMatrix4(v.matrixWorld).applyMatrix4(Bt)),Array.isArray(Et)){let Ft=bt.groups;for(let Kt=0,se=Ft.length;Kt<se;Kt++){let Nt=Ft[Kt],le=Et[Nt.materialIndex];le&&le.visible&&S.push(v,bt,le,K,me.z,Nt,L)}}else Et.visible&&S.push(v,bt,Et,K,me.z,null,L)}}}let St=v.children;for(let Rt=0,bt=St.length;Rt<bt;Rt++)Zs(St[Rt],L,K,W)}function ls(v,L,K,W){let{opaque:Y,transmissive:St,transparent:Rt}=v;E.setupLightsView(K),lt===!0&&st.setGlobalState(I.clippingPlanes,K),W&&At.viewport(Q.copy(W)),Y.length>0&&Bi(Y,L,K),St.length>0&&Bi(St,L,K),Rt.length>0&&Bi(Rt,L,K),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Js(v,L,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Nt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new An(1,1,{generateMipmaps:!0,type:Nt?Gn:_n,minFilter:En,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let St=E.state.transmissionRenderTarget[W.id],Rt=W.viewport||Q;St.setSize(Rt.z*I.transmissionResolutionScale,Rt.w*I.transmissionResolutionScale);let bt=I.getRenderTarget(),Et=I.getActiveCubeFace(),Ft=I.getActiveMipmapLevel();I.setRenderTarget(St),I.getClearColor(k),ot=I.getClearAlpha(),ot<1&&I.setClearColor(16777215,.5),I.clear(),_e&&P.render(K);let Kt=I.toneMapping;I.toneMapping=ei;let se=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),lt===!0&&st.setGlobalState(I.clippingPlanes,W),Bi(v,K,W),Jt.updateMultisampleRenderTarget(St),Jt.updateRenderTargetMipmap(St),be.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let le=0,He=L.length;le<He;le++){let ge=L[le],{object:xe,geometry:Ie,material:Ot,group:Le}=ge;if(Ot.side===Xe&&xe.layers.test(W.layers)){let ye=Ot.side;Ot.side=Je,Ot.needsUpdate=!0,Jr(xe,K,W,Ie,Ot,Le),Ot.side=ye,Ot.needsUpdate=!0,Nt=!0}}Nt===!0&&(Jt.updateMultisampleRenderTarget(St),Jt.updateRenderTargetMipmap(St))}I.setRenderTarget(bt,Et,Ft),I.setClearColor(k,ot),se!==void 0&&(W.viewport=se),I.toneMapping=Kt}function Bi(v,L,K){let W=L.isScene===!0?L.overrideMaterial:null;for(let Y=0,St=v.length;Y<St;Y++){let Rt=v[Y],{object:bt,geometry:Et,group:Ft}=Rt,Kt=Rt.material;Kt.allowOverride===!0&&W!==null&&(Kt=W),bt.layers.test(K.layers)&&Jr(bt,L,K,Et,Kt,Ft)}}function Jr(v,L,K,W,Y,St){H!==null&&Y.isNodeMaterial&&H.setObject(v,Y),v.onBeforeRender(I,L,K,W,Y,St),v.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),Y.onBeforeRender(I,L,K,W,v,St),Y.transparent===!0&&Y.side===Xe&&Y.forceSinglePass===!1?(Y.side=Je,Y.needsUpdate=!0,I.renderBufferDirect(K,L,W,Y,v,St),Y.side=Ui,Y.needsUpdate=!0,I.renderBufferDirect(K,L,W,Y,v,St),Y.side=Xe):I.renderBufferDirect(K,L,W,Y,v,St),v.onAfterRender(I,L,K,W,Y,St)}function cs(v){let L=0;for(let K of v)K.texture!==null&&L++;return L}function Zn(v,L,K){L.isScene!==!0&&(L=ee);let W=Ht.get(v),Y=E.state.lights,St=E.state.shadowsArray,Rt=Y.state.version,bt=at.getParameters(v,Y.state,St,L,K,E.state.lightProbeGridArray),Et=at.getProgramCacheKey(bt),Ft=W.programs;W.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,W.fog=L.fog;let Kt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;W.envMap=C.get(v.envMap||W.environment,Kt),W.envMapRotation=W.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Ft===void 0&&(v.addEventListener("dispose",Ae),Ft=new Map,W.programs=Ft,W.programVariants=new Map);let se=Ft.get(Et);if(se!==void 0){if(W.currentProgram===se&&W.lightsStateVersion===Rt)return Ks(v,bt),se}else bt.uniforms=at.getUniforms(v),H!==null&&v.isNodeMaterial&&H.build(v,K,bt),v.onBeforeCompile(bt,I),se=at.acquireProgram(bt,Et),Ft.set(Et,se),W.uniforms=bt.uniforms;let Nt=W.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Nt.clippingPlanes=st.uniform),Ks(v,bt),W.needsLights=js(v),W.lightsStateVersion=Rt,W.needsLights&&(Nt.ambientLightColor.value=Y.state.ambient,Nt.lightProbe.value=Y.state.probe,Nt.sunLights.value=Y.state.sun,Nt.sunLightShadows.value=Y.state.sunShadow,Nt.directionalLights.value=Y.state.directional,Nt.directionalLightShadows.value=Y.state.directionalShadow,Nt.spotLights.value=Y.state.spot,Nt.spotLightShadows.value=Y.state.spotShadow,Nt.rectAreaLights.value=Y.state.rectArea,Nt.ltc_1.value=Y.state.rectAreaLTC1,Nt.ltc_2.value=Y.state.rectAreaLTC2,Nt.pointLights.value=Y.state.point,Nt.pointLightShadows.value=Y.state.pointShadow,Nt.hemisphereLights.value=Y.state.hemi,Nt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Nt.sunShadowCascade.value=Y.state.sunShadowCascade,Nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Nt.spotLightMatrix.value=Y.state.spotLightMatrix,Nt.spotLightMap.value=Y.state.spotLightMap,Nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=cs(E.state.lightProbeGridArray),W.currentProgram=se,W.uniformsList=null,se}function hs(v,L,K,W,Y){let St=Ht.get(v),Rt=St.currentProgram.id+","+W+","+Y,bt=St.programVariants.get(Rt);return bt===void 0?(bt=Zn(v,L,K),St.programVariants.set(Rt,bt)):(St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=W,St.toneMapping=Y),bt}function zi(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Gs.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Ks(v,L){let K=Ht.get(v);K.outputColorSpace=L.outputColorSpace,K.batching=L.batching,K.batchingColor=L.batchingColor,K.instancing=L.instancing,K.instancingColor=L.instancingColor,K.instancingMorph=L.instancingMorph,K.skinning=L.skinning,K.morphTargets=L.morphTargets,K.morphNormals=L.morphNormals,K.morphColors=L.morphColors,K.morphTargetsCount=L.morphTargetsCount,K.numClippingPlanes=L.numClippingPlanes,K.numIntersection=L.numClipIntersection,K.vertexAlphas=L.vertexAlphas,K.vertexTangents=L.vertexTangents,K.toneMapping=L.toneMapping}function el(v,L,K,W,Y){L.isScene!==!0&&(L=ee),Jt.resetTextureUnits();let St=L.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?L.environment:null,bt=q===null?I.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ve.workingColorSpace,Et=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ft=C.get(W.envMap||Rt,Et),Kt=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,se=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!K.morphAttributes.position,le=!!K.morphAttributes.normal,He=!!K.morphAttributes.color,ge=ei;W.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ge=I.toneMapping);let xe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ie=xe!==void 0?xe.length:0,Ot=Ht.get(W),Le=E.state.lights;if(lt===!0&&(Dt===!0||v!==Z)){let Gt=v===Z&&W.id===z;st.setState(W,v,Gt)}let ye=!1,T=!1;W.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Le.state.version||Y.isBatchedMesh&&Ot.batching===!1||!Y.isBatchedMesh&&Ot.batching===!0||Y.isBatchedMesh&&Ot.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ot.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ot.instancing===!1||!Y.isInstancedMesh&&Ot.instancing===!0||Y.isSkinnedMesh&&Ot.skinning===!1||!Y.isSkinnedMesh&&Ot.skinning===!0||Y.isInstancedMesh&&Ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ot.instancingMorph===!1&&Y.morphTexture!==null||Ot.envMap!==Ft||W.fog===!0&&Ot.fog!==St||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==st.numPlanes||Ot.numIntersection!==st.numIntersection)||Ot.vertexAlphas!==Kt||Ot.vertexTangents!==se||Ot.morphTargets!==Nt||Ot.morphNormals!==le||Ot.morphColors!==He||Ot.morphTargetsCount!==Ie||Ot.numLightProbeGrids!==cs(E.state.lightProbeGridArray)?ye=!0:(Ot.outputColorSpace!==bt||Ot.toneMapping!==ge)&&(T=!0):(ye=!0,Ot.__version=W.version);let et=Ot.currentProgram;(ye===!0||T===!0)&&(et=T===!0?hs(W,L,Y,bt,ge):Zn(W,L,Y),H&&W.isNodeMaterial&&H.onUpdateProgram(W,et,Ot));let nt=!1,xt=!1,X=!1,$=et.getUniforms(),Ut=Ot.uniforms;if(At.useProgram(et.program)&&(nt=!0,xt=!0,X=!0),W.id!==z&&(z=W.id,xt=!0),nt||Z!==v){At.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),$.setValue(N,"projectionMatrix",v.projectionMatrix),$.setValue(N,"viewMatrix",v.matrixWorldInverse);let Zt=$.map.cameraPosition;Zt!==void 0&&Zt.setValue(N,Fe.setFromMatrixPosition(v.matrixWorld)),Ee.logarithmicDepthBuffer&&$.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&$.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),Z!==v&&(Z=v,xt=!0,X=!0)}if(Ot.needsLights&&(Le.state.sunShadowMap.length>0&&$.setValue(N,"sunShadowMap",Le.state.sunShadowMap,Jt),Le.state.directionalShadowMap.length>0&&$.setValue(N,"directionalShadowMap",Le.state.directionalShadowMap,Jt),Le.state.spotShadowMap.length>0&&$.setValue(N,"spotShadowMap",Le.state.spotShadowMap,Jt),Le.state.pointShadowMap.length>0&&$.setValue(N,"pointShadowMap",Le.state.pointShadowMap,Jt)),Y.isSkinnedMesh){$.setOptional(N,Y,"bindMatrix"),$.setOptional(N,Y,"bindMatrixInverse");let Gt=Y.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),$.setValue(N,"boneTexture",Gt.boneTexture,Jt))}Y.isBatchedMesh&&($.setOptional(N,Y,"batchingTexture"),$.setValue(N,"batchingTexture",Y._matricesTexture,Jt),$.setOptional(N,Y,"batchingIdTexture"),$.setValue(N,"batchingIdTexture",Y._indirectTexture,Jt),$.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&$.setValue(N,"batchingColorTexture",Y._colorsTexture,Jt));let Me=K.morphAttributes;if((Me.position!==void 0||Me.normal!==void 0||Me.color!==void 0)&&rt.update(Y,K,et),(xt||Ot.receiveShadow!==Y.receiveShadow)&&(Ot.receiveShadow=Y.receiveShadow,$.setValue(N,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&L.environment!==null&&(Ut.envMapIntensity.value=L.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=lx()),xt){if($.setValue(N,"toneMappingExposure",I.toneMappingExposure),Ot.needsLights&&ki(Ut,X),St&&W.fog===!0&&ht.refreshFogUniforms(Ut,St),ht.refreshMaterialUniforms(Ut,W,ct,Lt,E.state.transmissionRenderTarget[v.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Gt=A,Zt=0;for(let Pt of E.state.lightProbeGridArray)Pt.texture!==null&&(Gt.textures[Zt]=Pt.texture,Gt.min[Zt]=Pt.boundingBox.min,Gt.max[Zt]=Pt.boundingBox.max,Gt.resolution[Zt]=Pt.resolution,Zt++);for(let Pt in Gt)Gt[Pt].length=Zt;Ut.probesSH.value=Gt.textures,Ut.probesMin.value=Gt.min,Ut.probesMax.value=Gt.max,Ut.probesResolution.value=Gt.resolution}Gs.upload(N,zi(Ot),Ut,Jt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Gs.upload(N,zi(Ot),Ut,Jt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&$.setValue(N,"center",Y.center),$.setValue(N,"modelViewMatrix",Y.modelViewMatrix),$.setValue(N,"normalMatrix",Y.normalMatrix),$.setValue(N,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Gt=W.uniformsGroups;for(let Zt=0,Pt=Gt.length;Zt<Pt;Zt++){let ae=Gt[Zt];wt.update(ae,et),wt.bind(ae,et)}}return et}function ki(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function js(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(v,L,K){let W=Ht.get(v);W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ht.get(v.texture).__webglTexture=L,Ht.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let K=Ht.get(v);K.__webglFramebuffer=L,K.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,K=0){q=v,U=L,B=K;let W=null,Y=!1,St=!1;if(v){let bt=Ht.get(v);if(bt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(N.FRAMEBUFFER,bt.__webglFramebuffer),Q.copy(v.viewport),j.copy(v.scissor),ut=v.scissorTest,At.viewport(Q),At.scissor(j),At.setScissorTest(ut),z=-1;return}else if(bt.__webglFramebuffer===void 0)Jt.setupRenderTarget(v);else if(bt.__hasExternalTextures)Jt.rebindTextures(v,Ht.get(v.texture).__webglTexture,Ht.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Kt=v.depthTexture;if(bt.__boundDepthTexture!==Kt){if(Kt!==null&&Ht.has(Kt)&&(v.width!==Kt.image.width||v.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(v)}}let Et=v.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(St=!0);let Ft=Ht.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ft[L])?W=Ft[L][K]:W=Ft[L],Y=!0):v.samples>0&&Jt.useMultisampledRTT(v)===!1?W=Ht.get(v).__webglMultisampledFramebuffer:Array.isArray(Ft)?W=Ft[K]:W=Ft,Q.copy(v.viewport),j.copy(v.scissor),ut=v.scissorTest}else Q.copy(zt).multiplyScalar(ct).floor(),j.copy(de).multiplyScalar(ct).floor(),ut=mt;if(K!==0&&(W=J),At.bindFramebuffer(N.FRAMEBUFFER,W)&&At.drawBuffers(v,W),At.viewport(Q),At.scissor(j),At.setScissorTest(ut),Y){let bt=Ht.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,bt.__webglTexture,K)}else if(St){let bt=L;for(let Et=0;Et<v.textures.length;Et++){let Ft=Ht.get(v.textures[Et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Et,Ft.__webglTexture,K,bt)}}else if(v!==null&&K!==0){let bt=Ht.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bt.__webglTexture,K)}z=-1};function ai(v){let L=Ht.get(v);return(L.__readFormat!==v.format||L.__readType!==v.type)&&(L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=Ee.textureFormatReadable(v.format),L.__typeReadable=Ee.textureTypeReadable(v.type)),L}this.readRenderTargetPixels=function(v,L,K,W,Y,St,Rt,bt=0){if(!(v&&v.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ht.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt],Array.isArray(Et)&&(Et=Et[0])),Et){At.bindFramebuffer(N.FRAMEBUFFER,Et);try{let Ft=v.textures[bt],Kt=Ft.format,se=Ft.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+bt);let Nt=ai(Ft);if(Nt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-W&&K>=0&&K<=v.height-Y&&N.readPixels(L,K,W,Y,dt.convert(Kt),dt.convert(se),St)}finally{let Ft=q!==null?Ht.get(q).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(v,L,K,W,Y,St,Rt,bt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ht.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt],Array.isArray(Et)&&(Et=Et[0])),Et)if(L>=0&&L<=v.width-W&&K>=0&&K<=v.height-Y){At.bindFramebuffer(N.FRAMEBUFFER,Et);let Ft=v.textures[bt],Kt=Ft.format,se=Ft.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+bt);let Nt=ai(Ft);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,le),N.bufferData(N.PIXEL_PACK_BUFFER,St.byteLength,N.STREAM_READ),N.readPixels(L,K,W,Y,dt.convert(Kt),dt.convert(se),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let He=q!==null?Ht.get(q).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,He);let ge=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await tu(N,ge,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,le),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,St),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(le),N.deleteSync(ge),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,K=0){let W=Math.pow(2,-K),Y=Math.floor(v.image.width*W),St=Math.floor(v.image.height*W),Rt=L!==null?L.x:0,bt=L!==null?L.y:0;Jt.setTexture2D(v,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,Rt,bt,Y,St),At.unbindTexture()},this.copyTextureToTexture=function(v,L,K=null,W=null,Y=0,St=0){let Rt,bt,Et,Ft,Kt,se,Nt,le,He,ge=v.isCompressedTexture?v.mipmaps[St]:v.image;if(K!==null)Rt=K.max.x-K.min.x,bt=K.max.y-K.min.y,Et=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,Kt=K.min.y,se=K.isBox3?K.min.z:0;else{let $=Math.pow(2,-Y);Rt=Math.floor(ge.width*$),bt=Math.floor(ge.height*$),v.isDataArrayTexture?Et=ge.depth:v.isData3DTexture?Et=Math.floor(ge.depth*$):Et=1,Ft=0,Kt=0,se=0}W!==null?(Nt=W.x,le=W.y,He=W.z):(Nt=0,le=0,He=0);let xe=dt.convert(L.format),Ie=dt.convert(L.type),Ot;L.isData3DTexture?(Jt.setTexture3D(L,0),Ot=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Jt.setTexture2DArray(L,0),Ot=N.TEXTURE_2D_ARRAY):(Jt.setTexture2D(L,0),Ot=N.TEXTURE_2D),At.activeTexture(N.TEXTURE0),At.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),At.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),At.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Le=At.getParameter(N.UNPACK_ROW_LENGTH),ye=At.getParameter(N.UNPACK_IMAGE_HEIGHT),T=At.getParameter(N.UNPACK_SKIP_PIXELS),et=At.getParameter(N.UNPACK_SKIP_ROWS),nt=At.getParameter(N.UNPACK_SKIP_IMAGES);At.pixelStorei(N.UNPACK_ROW_LENGTH,ge.width),At.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ge.height),At.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),At.pixelStorei(N.UNPACK_SKIP_ROWS,Kt),At.pixelStorei(N.UNPACK_SKIP_IMAGES,se);let xt=v.isDataArrayTexture||v.isData3DTexture,X=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let $=Ht.get(v),Ut=Ht.get(L),Me=Ht.get($.__renderTarget),Gt=Ht.get(Ut.__renderTarget);At.bindFramebuffer(N.READ_FRAMEBUFFER,Me.__webglFramebuffer),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Zt=0;Zt<Et;Zt++)xt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.get(v).__webglTexture,Y,se+Zt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.get(L).__webglTexture,St,He+Zt)),N.blitFramebuffer(Ft,Kt,Ft+Rt,Kt+bt,Nt,le,Nt+Rt,le+bt,N.DEPTH_BUFFER_BIT,N.NEAREST);At.bindFramebuffer(N.READ_FRAMEBUFFER,null),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||v.isRenderTargetTexture||Ht.has(v)){let $=Ht.get(v),Ut=Ht.get(L);At.bindFramebuffer(N.READ_FRAMEBUFFER,R),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let Me=0;Me<Et;Me++)xt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$.__webglTexture,Y,se+Me):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$.__webglTexture,Y),X?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.__webglTexture,St,He+Me):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ut.__webglTexture,St),Y!==0?N.blitFramebuffer(Ft,Kt,Ft+Rt,Kt+bt,Nt,le,Nt+Rt,le+bt,N.COLOR_BUFFER_BIT,N.NEAREST):X?N.copyTexSubImage3D(Ot,St,Nt,le,He+Me,Ft,Kt,Rt,bt):N.copyTexSubImage2D(Ot,St,Nt,le,Ft,Kt,Rt,bt);At.bindFramebuffer(N.READ_FRAMEBUFFER,null),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else X?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(Ot,St,Nt,le,He,Rt,bt,Et,xe,Ie,ge.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ot,St,Nt,le,He,Rt,bt,Et,xe,ge.data):N.texSubImage3D(Ot,St,Nt,le,He,Rt,bt,Et,xe,Ie,ge):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,St,Nt,le,Rt,bt,xe,Ie,ge.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,St,Nt,le,ge.width,ge.height,xe,ge.data):N.texSubImage2D(N.TEXTURE_2D,St,Nt,le,Rt,bt,xe,Ie,ge);At.pixelStorei(N.UNPACK_ROW_LENGTH,Le),At.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye),At.pixelStorei(N.UNPACK_SKIP_PIXELS,T),At.pixelStorei(N.UNPACK_SKIP_ROWS,et),At.pixelStorei(N.UNPACK_SKIP_IMAGES,nt),St===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Ot),At.unbindTexture()},this.initRenderTarget=function(v){Ht.get(v).__webglFramebuffer===void 0&&Jt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Jt.setTextureCube(v,0):v.isData3DTexture?Jt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Jt.setTexture2DArray(v,0):Jt.setTexture2D(v,0),At.unbindTexture()},this.resetState=function(){U=0,B=0,q=null,At.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};function cx(i){let t=[],e=[],n=[],s=(o,l,c,h,f,u)=>{t.push(o,l,c),e.push(h,f,u)};for(let o=0;o<(i?4:9);o++){let l=2.39996323*o,c=Math.sin(l),h=Math.cos(l),f=o*4.18+.9,u=Math.sin(f),d=Math.cos(f),g=.028+.059*(7*o%9)/8,y=.122+.095*((5*o+3)%11)/10,m=g*c,p=g*h,M=.017+.005*(o%3),b=u*(.049+.004*o),A=d*(.049+.004*o),S=t.length/3;s(m-d*M,0,p+u*M,.058,.115,.027),s(m+d*M,0,p-u*M,.075,.129,.024),s(m+b*.29-d*M*.54,y*.63,p+A*.29+u*M*.54,.21,.342,.068),s(m+b*.29+d*M*.54,y*.63,p+A*.29-u*M*.54,.24,.39,.095),s(m+b,y,p+A,.5,.61,.185),n.push(S,S+1,S+2,S+2,S+1,S+3,S+2,S+3,S+4)}let r=new ze;r.setAttribute("position",new Ue(t,3)),r.setAttribute("color",new Ue(e,3)),r.setIndex(n);let a=[];for(let o=0;o<t.length;o+=3)a.push(0,1,0);return r.setAttribute("normal",new Ue(a,3)),r}function ku(i,t,e){let n=[],s=new We,r=new Yt,a={value:0},o,l;function c(h){o||(o=cx(t),l=new un({vertexColors:!0,side:Xe}),l.onBeforeCompile=u=>{e(u),u.uniforms.growth=a,u.vertexShader=`uniform float growth;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y*=growth*(1.-smoothstep(52.,106.,distance(cameraPosition,instanceMatrix[3].xyz)));`),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal*=faceDirection;`)});let f=new wn(o,l,h.length/2);for(let u=0;u<h.length;u+=2){let d=h[u],g=h[u+1],y=Math.imul(Math.round(d*203),728513)^Math.imul(Math.round(g*265),492103),m=.5+.25*Math.sin(d*1.2+g*.71)+.25*Math.sin(g*2.3-d*.69),p=.76+.24*(y>>>8&255)/255;s.position.set(d,.072,g),s.rotation.y=(y&255)*.02454369,s.scale.set(p,p*(.73+.72*m),p),s.updateMatrix(),f.setMatrixAt(u/2,s.matrix);let M=.67+.36*(y>>>16&255)/255;r.setRGB(M,M*.95+.058,M*.8),f.setColorAt(u/2,r)}return f.receiveShadow=!0,i.add(f),f}return{add(h){h?.length&&n.push({points:h})},update(h){if(n.length){a.value=1-es.smoothstep(h,64,103);for(let f of n)!f.mesh&&a.value&&(f.mesh=c(f.points)),f.mesh&&(f.mesh.visible=a.value>0)}},reset(){n.length=0},dispose(){o?.dispose(),l?.dispose()}}}function hx(i){let{position:t,color:e}=i.attributes,n=i.index.array,s=[],r=[],a=[],o=[],l=[],c=new V,h=c.clone(),f=c.clone(),u=c.clone(),d=c.clone(),g=8426,y=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;for(let p=0;p<n.length;p+=3){let M=n[p];if(e.getY(M)<=e.getX(M))continue;c.fromBufferAttribute(t,M),h.fromBufferAttribute(t,n[p+1]).sub(c),f.fromBufferAttribute(t,n[p+2]).sub(c),u.crossVectors(h,f);let b=Math.floor(u.length()*112+y());if(b){u.normalize();for(let A=0;A<b;A++){let S=y(),E=y();S+E>1&&(S=1-S,E=1-E),d.copy(c).addScaledVector(h,S).addScaledVector(f,E);let x=y()*Math.PI*2,w=.42+.48*d.y+.25*u.y+.4*(y()-.5),F=u.x*.74,I=u.y*.74+.49,D=u.z*.74;for(let H=-1;H<=1;H++){let J=x+H*1.36,R=.021+.024*y(),O=w*(.71+.48*y()),U=(u.x*.79+Math.cos(J)*.69)*R,B=(u.y*.58+y()-.5)*R,q=(u.z*.79+Math.sin(J)*.69)*R,z=.22+.14*y(),Z=-Math.sin(J)*R*z,Q=Math.cos(J)*R*z,j=s.length/3;for(let ut=0;ut<4;ut++){let k=ut===0?0:ut===3?1:.51,ot=ut===1?-1:ut===2?1:0,pt=O*(.49+.76*k);s.push(d.x,d.y,d.z),o.push(k*U+ot*Z,k*B+Math.abs(ot)*.11*R,k*q+ot*Q),r.push((.058+.078*k)*pt,(.187+.075*k)*pt,.048*pt),a.push(F,I,D)}l.push(j,j+1,j+2,j+2,j+1,j+3)}}}}let m=new ze;for(let[p,M]of Object.entries({position:s,color:r,normal:a,tip:o}))m.setAttribute(p,new Ue(M,3));return m.setIndex(l),m.normalizeNormals(),m.computeBoundingSphere(),m.boundingSphere.radius+=.12,m}function Vu(i,t){let e=[],n=[],s=new Se,r=new Yt,a=6,o=new V,l=new xn,c,h,f;function u(){h??(h=hx(e[0].mesh.geometry)),f||(f=new un({side:Xe,vertexColors:!0}),f.onBeforeCompile=d=>{t(d),d.vertexShader=`attribute vec3 tip;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=tip*(1.-smoothstep(29.,64.,distance(cameraPosition,instanceMatrix[3].xyz)));`),d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal*=faceDirection;`)}),c=new wn(h,f,a),c.receiveShadow=!0,i.add(c)}return{add(d){for(let g=0;g<d.count;g++)d.getMatrixAt(g,s),e.push({mesh:d,i:g,h:s.elements[5],foot:new V().setFromMatrixPosition(s),d:0})},update(d,g){if(c&&(c.visible=!1),!e.length||g>110)return;l.copy(d.quaternion).invert();let y=Math.tan(d.fov*Math.PI/360);for(let M of e){if(o.subVectors(M.foot,d.position),M.d=o.lengthSq(),M.d>=4096)continue;let b=M.h;o.y+=.65*b,o.applyQuaternion(l),(o.z>b||Math.abs(o.y)>b-o.z*y||Math.abs(o.x)>b*(1+y*d.aspect)-o.z*y*d.aspect)&&(M.d=1/0)}if(e.sort((M,b)=>M.d-b.d),e[0].d>=4096)return;c||u();let m=0,p=!1;for(;m<a&&m<e.length&&e[m].d<4096;){let M=e[m];if(M===n[m]){m++;continue}p=!0,n[m]=M,M.mesh.getMatrixAt(M.i,s),M.mesh.getColorAt(M.i,r),c.setMatrixAt(m,s),c.setColorAt(m,r),m++}c.visible=!0,!(!p&&m===c.count)&&(c.count=m,p&&(c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0),c.computeBoundingSphere())},reset(){n.length=e.length=0,c=null},dispose(){h?.dispose(),f?.dispose()}}}var Cn=Uint8Array,Ws=Uint16Array,ux=Int32Array,Gu=new Cn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hu=new Cn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),fx=new Cn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Wu=function(i,t){for(var e=new Ws(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new ux(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Xu=Wu(Gu,2),Yu=Xu.b,dx=Xu.r;Yu[28]=258,dx[258]=28;var qu=Wu(Hu,0),px=qu.b,HM=qu.r,wc=new Ws(32768);for(we=0;we<32768;++we)Mi=(we&43690)>>1|(we&21845)<<1,Mi=(Mi&52428)>>2|(Mi&13107)<<2,Mi=(Mi&61680)>>4|(Mi&3855)<<4,wc[we]=((Mi&65280)>>8|(Mi&255)<<8)>>1;var Mi,we,Hr=(function(i,t,e){for(var n=i.length,s=0,r=new Ws(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ws(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Ws(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[wc[f]>>l]=c}else for(o=new Ws(n),s=0;s<n;++s)i[s]&&(o[s]=wc[a[i[s]-1]++]>>15-i[s]);return o}),Wr=new Cn(288);for(we=0;we<144;++we)Wr[we]=8;var we;for(we=144;we<256;++we)Wr[we]=9;var we;for(we=256;we<280;++we)Wr[we]=7;var we;for(we=280;we<288;++we)Wr[we]=8;var we,Zu=new Cn(32);for(we=0;we<32;++we)Zu[we]=5;var we;var mx=Hr(Wr,9,1);var gx=Hr(Zu,5,1),bc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Wn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Ac=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},xx=function(i){return(i+7)/8|0},vx=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Cn(i.subarray(t,e))};var _x=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Xn=function(i,t,e){var n=new Error(t||_x[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Xn),!e)throw n;return n},yx=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new Cn(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new Cn(s*3));var c=function(zt){var de=e.length;if(zt>de){var mt=new Cn(Math.max(de*2,zt));mt.set(e),e=mt}},h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,g=t.d,y=t.m,m=t.n,p=s*8;do{if(!d){h=Wn(i,f,1);var M=Wn(i,f+1,3);if(f+=3,M)if(M==1)d=mx,g=gx,y=9,m=5;else if(M==2){var E=Wn(i,f,31)+257,x=Wn(i,f+10,15)+4,w=E+Wn(i,f+5,31)+1;f+=14;for(var F=new Cn(w),I=new Cn(19),D=0;D<x;++D)I[fx[D]]=Wn(i,f+D*3,7);f+=x*3;for(var H=bc(I),J=(1<<H)-1,R=Hr(I,H,1),D=0;D<w;){var O=R[Wn(i,f,J)];f+=O&15;var b=O>>4;if(b<16)F[D++]=b;else{var U=0,B=0;for(b==16?(B=3+Wn(i,f,3),f+=2,U=F[D-1]):b==17?(B=3+Wn(i,f,7),f+=3):b==18&&(B=11+Wn(i,f,127),f+=7);B--;)F[D++]=U}}var q=F.subarray(0,E),z=F.subarray(E);y=bc(q),m=bc(z),d=Hr(q,y,1),g=Hr(z,m,1)}else Xn(1);else{var b=xx(f)+4,A=i[b-4]|i[b-3]<<8,S=b+A;if(S>s){l&&Xn(0);break}o&&c(u+A),e.set(i.subarray(b,S),u),t.b=u+=A,t.p=f=S*8,t.f=h;continue}if(f>p){l&&Xn(0);break}}o&&c(u+131072);for(var Z=(1<<y)-1,Q=(1<<m)-1,j=f;;j=f){var U=d[Ac(i,f)&Z],ut=U>>4;if(f+=U&15,f>p){l&&Xn(0);break}if(U||Xn(2),ut<256)e[u++]=ut;else if(ut==256){j=f,d=null;break}else{var k=ut-254;if(ut>264){var D=ut-257,ot=Gu[D];k=Wn(i,f,(1<<ot)-1)+Yu[D],f+=ot}var pt=g[Ac(i,f)&Q],Lt=pt>>4;pt||Xn(3),f+=pt&15;var z=px[Lt];if(Lt>3){var ot=Hu[Lt];z+=Ac(i,f)&(1<<ot)-1,f+=ot}if(f>p){l&&Xn(0);break}o&&c(u+131072);var ct=u+k;if(u<z){var Vt=r-z,he=Math.min(z,ct);for(Vt+u<0&&Xn(3);u<he;++u)e[u]=n[Vt+u]}for(;u<ct;++u)e[u]=e[u-z]}}t.l=d,t.p=j,t.b=u,t.f=h,d&&(h=1,t.m=y,t.d=g,t.n=m)}while(!h);return u!=e.length&&a?vx(e,0,u):e.subarray(0,u)};var Mx=new Cn(0);var Sx=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Xn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},bx=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Jo(i,t){var e=Sx(i);return e+8>i.length&&Xn(6,"invalid gzip data"),yx(i.subarray(e,-8),{i:2},t&&t.out||new Cn(bx(i)),t&&t.dictionary)}var Ax=typeof TextDecoder<"u"&&new TextDecoder,wx=0;try{Ax.decode(Mx,{stream:!0}),wx=1}catch{}function Ju(i,t,e,n,s){let r=t?null:Vu(i,n),a=[],o=new un({vertexColors:!0,side:Xe}),l=new We,c=new Yt;function h(u){if(a[u])return a[u];let d=Jo(Uint8Array.from(atob(Ex[u]),x=>x.charCodeAt(0))),g=new DataView(d.buffer,d.byteOffset,d.length),y=g.getUint16(0,!0),m=g.getUint16(2,!0)*3,p=new Float32Array(y*3),M=new Uint8Array(y*3),b=new Uint16Array(m),A=Tx.map(x=>new Yt(x).toArray().map(w=>Math.round(w*255))),S=4;for(let x=0;x<y;x++)p[3*x]=(d[S++]-128)/192,p[3*x+1]=(d[S++]-16)/184,p[3*x+2]=(d[S++]-128)/192,M.set(A[d[S++]],3*x);for(let x=0;x<m;x++,S+=2)b[x]=g.getUint16(S,!0);let E=a[u]=new ze;return E.setAttribute("position",new De(p,3)),E.setAttribute("color",new De(M,3,!0)),E.setIndex(new De(b,1)),E.computeVertexNormals(),E}o.onBeforeCompile=u=>{n(u),u.uniforms.dark=e,u.uniforms.grain={value:s},u.vertexShader=`varying vec3 twig;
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
   // Let skylight reach the open crowns and cool the lower leaves.
   float sun=smoothstep(.01,.30,reflectedLight.directDiffuse.g);
   shade*=mix(vec3(.69,.84,.99),vec3(1.12,1.04,.83),light);
   shade+=vec3(.084,.083,.017)*sun*light*(.26+.74*fleck)*(1.-dark);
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
   #include <opaque_fragment>`)};function f(u){if(!u?.length)return;let d=[[],[],[]];for(let g=0;g<u.length;g+=3){let y=u[g],m=u[g+1],p=y*y+m*m,M=t?2:p<135**2&&d[0].length<15?0:p<255**2&&d[1].length<60?1:2;d[M].push(g)}d.forEach((g,y)=>{if(!g.length)return;let m=new wn(h(y),o,g.length);g.forEach((p,M)=>{let b=u[p],A=u[p+1],S=u[p+2],E=Math.imul(Math.round(b*241),34579)^Math.imul(Math.round(A*314),79811),x=(E&255)/255,w=(E>>>8&255)/255,F=(E>>>16&255)/255;l.position.set(b,0,A),l.rotation.y=x*6.283,l.scale.set(S*(.79+.133*w),S*(.92+.11*F),S*(.75+.17*x)),l.updateMatrix(),m.setMatrixAt(M,l.matrix),c.setRGB(.57+.55*F,.68+.28*w,1.12-.54*F),m.setColorAt(M,c)}),m.castShadow=m.receiveShadow=!0,i.add(m),y||r?.add(m)})}return{add:f,update:(u,d)=>r?.update(u,d),reset:()=>r?.reset(),dispose(){r?.dispose(),a.forEach(u=>u.dispose()),o.dispose()}}}var Tx=[4470055,6377017,8678218,1982515,2512955,3500097,4750146,6262846,7905093,9942870],Ex=["H4sIAAAAAAACEyWWZ3xVZbaH17tz9t4HREXsvWJHpYqFLiAgCb2FXgIB0ghJSDnp9ZCcNNJOCklIr4R0IKGEQCiCjRnbqHPv6HjHGUfHcdRru8/O/bCetZ73/9/5xC/kivpCS9YiJEoLVwe0OC1GS1UpWqIkjo2S6LGRKnIsb2OTVNLYeEnxjJE4r2gV45WgJXilqFTPRImNDJeoyHAVERmlOSJjVGykQ1K6YySpO1oldsdqSd3xKqU7TpK8YiVuWZxKWJKkFW8MlcItYcq9KUJrTgyVxuRQ1ZQUrp3NcMhpV7Q6kxHz/53NYap4c7jWkuYtzU5v1eJcr9VsPuBxen+ErTlooy0jyMfDtSfN42hwoX49xtdojFmoJ6T62LKT8vSzKYeNyyVbjarClUZ2cZjekHfIuFrkNNtrQ83GgE0ePdErPMojlthKHXttvREBHn2ps/WcVE/9iDNEH0rbq7fkzzRK8tcaRwsDjcH8VebRqjVmf1iU7WKMU7+UEGQciw/Q2xyp+kdpTuNK5najNj3Y6Mo8ZL5fEms/595tthXHGRfc+eZgZaw9cV20xK6JVfHrE7Q9u0Nkp2+Y8t0Trnln75K1Wb5qXc4ebUnRSvEqXKW8ilZru/eE0glVvrvDtfn5UTIvL0rNz3Nom/f6eSwIW217Ldyh+0Sm2qIignW/0KUek51rjGnOdCMgO1dPc221bc+ebkxp2GG8Xpto7K0N1/0bVuqLK+cYK9p8zIWRkR5TEyI8FiRm2rYkOmyLEnZ6PJefaizNzte35wbr0wo265OOZBrLKp36kiP+xsSafcbspmhzacJa27L0+fp013rDKz3Atj1jjT63aKYxJW+zsdYdYO4q9jSn18w1Z9XsMDdWrTe8q2faPVuW2WO2xknithgV4+PQnIEF4grKV87gQ9rBvHrJyK9TBwtqteTSU5Ja1q+Sy/q0jKBD4gzOU+lBBVqdu1Zqi2tVnbtOcwZV2pxxA3q1o053O9L1/Qlpun9Mo16QdVXvLqgyCvLjDJ+cHGNn3qBRXTdk1tVUmumNB+17G+vN2OpLpqu31V4VW2M76jpma3MWGPlp+Xquq0M/V9xmdrhdRmaJ2yhxnzIGmqrttQ25ZkFTo72l6ZTZ1NZgT009oTtc5408a7KajfBDrYbj8HWj0n3OdJXXGAElnWZq4x/tRfV9Znxzkz2o+Zw9qe3siLg9URLl71Cx/rFaSoSPJEbtVClRvlruYW/JqvBWORUbtOpaT6mq81LVdUu0lEg6kXQcvlp01QKJqlqgHNULtczILR4Vqa/bHKnzbYEHd+rO9DhbY7KfraJ4khFU9qoe6A7RS0oTjFOHt+h5vZON/b2L9PguP72+19/oPr7IzBtYaUY7F3s48qfqvvns3K0e2QVv6MEV4/VtR1bqKTXb9fzaWTa/tpfMoO6VhrNjmZnWNUGP7J9rVuQssXWWeemH3TP1jMJltspCH9vJmhl6QcMUw1nvbbRW7zA6Oqab+V2zjJLOTfae7tVmXd9ie1QI/+bDHcoRFq7tTMgQ36R0tTMxTVtRmyOr6rPVirpMbXqrS2YcdanpRzM036SD4pN4UPkmZGhrmptkdVOTWtPUrHknZNpm5uTaVuQ268HZpbbAvCjd89B+27iqWmNt3Qk9ts6t+9X56pMr9xkv9rcam/qPmkGnXeay/kDzheMppueVXPva7HrbYne3sau4Q9/hLjIWl5ToS1uGjP11x/QttdnGjNpqY82J86Zvf7O5/HiJffbxdmPVuTb77KJMffKRRGNKVZmxvMZtelbGGY82p5hTW+rMNS2HzPnNoebj/Vkjph8vty85lTxiUn+E+fJg+ojYWH6fxkeq6JgYrcgVJ/lZ8aogI0mrb3dJbUemqjuWrXWfKJeukxWq60SlVpRBJzNeFWYmab3d4dLdE656eiK0SleG7WRJhd5dHm0UFAXYko+49OLSBuO99hJ9oHO3ebBtjxndWWLUtx83rl52mT2DAfbMC/H2vMs15skrx8zW93LsHaWRtksN4bajVT56WZND76zN1t/p9DcaO7aYZb1J+kB7tnHx7HZ747k9ZtuFFPPqxQSz7+0we0d1qd7b1mIMNrnNlhanXtFUqZ/v7Tavncwx6k6mmKUnWswrg632gfM59toh94iWwU6z51r1iNiMZI/yqv22/Ye32laXxdlCymttJWXlHjWt63T/tlX8DnLpSe1tek9PgV5wydPwvbLN2PtmnlH8TpXe/uYBI/2zCDOpK05SeuNUcne05j/kkICLUcp/KFLb1xxt23HcT9/a59Ljel16TE+gvnzIz9x8wW0eHHLqkRe26ss/DLf7/SHLSLgeYex5b7O5+7Nw+/D/R72x/Lx4rfBqqhRcTVOFV51aXnuSraivUK87E6e7TgXo8X1OveFqmdH0VoiefNXPcLzlNlo+zjcrPjtgT/0s0cz5tNLu/jzDLqLEEGF0Lk1MaGKaeIgd2jEPsckIOAKz0dWhjun0boA3yEguU0bBUZhJ70Z4I2andxO8CbO+GAlHYiPpjYaj5WauUXILvAUbRW8MHIPdSO9WeCtmfXEzvBm7md7t8Ha5jesWuQPegd1C7054JzaG3l3wLsz64jZ4G3a33CP3w/vlPq575QH4AHYvb/fB+7D78IfgQ/Ig1wPyMHwYs5IH4YPYg/ij8FF5hOtheQw+hlnJI/ARbKw8Lk/Bp+RJrifkafg09gRvT8InsWdknDwLn2M/I8+zn5EX2M/w+gIzTibACTKe6zmZCCdiz9GYBCdhz9ObDCdj1hfj4XhsPL0X4YsyhWuiTIVTsYn0XoIvYZPovQxfxqwvpsAp2BR6rzBT4VSyV5iXoZW8Iq/KdJkGZ7BflZnsV/GZzHSZDWfLLK4ZMgfOwWaQvQZfw6zWLDgLm0U2D86TuVxzZD6cj80hex2+jlmtuXAuNpdsATMfzscXDL8tkIXyhiyCi9kLxZO9EPdk3pAlcIl4cS2WpXAptphsGVyGWS0v6IV5ka2AK2Q511JZCVdiS8lWwVWY1VoOl2PLyVYzK+FKfPXw22pZI2tlPVwv3lzrZAPcgK3jzRt6Y974JrhJNnJtkM1wM2YlG+FGbCO+FW6VLVybZRvchlnJFrgF2y47ZBfcJTu5fMQX+mI+vO2EO7Hdslf2QD/2bvFn75YA9m5eA5i9EgSDJJDLT/bBfZgfjWAYjPnT2w/3Y9YXgTAQC6QXCkMlhGufhMEwbB+9A/AAFkwvHIZj1hchMAQLoRfBhMEwsggmHFpJhESKQ6JgNDtSYtiReAzjkDgYJ7Fc0RIP47FosgSYgFmtWBiL8Ze6JMEkSeSKl2SYjMWTpcAUzGolwkQskSyVSYbJeOrwW6qkyUFxwnR2mmSw0/AM5qBkwkxxcaVLFszC0smyYTZmtVzQhbnIcmGu5HBlySF4CMsiy4N5mNXKgTlYDlk+cwgewvOH3/KlQAqlGBaLm6tISmAJVsSbG7oxN14Gy6SUq0QOw8OYlZTCUqwUr4AVUs51WCphJWYl5bAcOyJVUgtrpYarWupgHVbNWw2sweqlURpgE7temtn10sKu57WFaZSj8Ki0cjVJG2zDmmgcg8ewZnrtsB2zvmiFrVgrvU7YKR1cbdIFu7A2et2wGztGrwf2YNYXHbAD66DXy3TBLrJepgdaSa8cl5NyAvaxj0s/+zjez5yU0/C0nOLqkzPwDNZHdhaexazWKXgKO0V2Dp6TAa4zMggHsTNk5+F5zGoNwAFsgOwCMwgH8QvDbxdkSC7JRXiZPSRX2EP4FeaSXIVX5U2uy3INXsMuk70F38Ks1pvwTexNsnfgO/I21zV5F76LXSN7D76HWa234dvY22TXmXfhu/j14bfr8gf5o3wIP5QPuN6Xj+BH2Pu8fQA/wD7A/wT/JB9zfSSfwE8wK/kYfox9jH8GP5NPuT6RP8M/Y1byKfwU+y/5b/kCfiGfc/1F/gr/iv2Ft8/h59iX8jf5H/gV+0v5O/tL+Qf7S17/wfxN/gn/KV9zfSXfwG+wr2h8C7/F/k7vX/BfmPXF1/Br7Gt6/4b/lu+4vpHv4ffYN/T+A/+DfUvvB/gDZn3xHfwO+47ej8z38HuyH5kfoJX8KD/Jz/K/8Bf2T/Ir+yf8V+Zn+R3+Lr9x/cKfYT8zv3P9Kkr9woiyWr/hv2G/0fSAHkqjJcoGbcqDllI61HmxWhrUMI3MYGzQhhvDb4Yy1QhlhyPZprqBbeI3MCPUjfBGNYprpLoJ3oSNJLsZ3oxZrVFwFDaK7BZ4ixrNdZMaA8dgN5HdCm/FrNZoOBobTXYbMwaOwW8bfrtN3a7uUHfDu9VdXHeqe+A92J283QXvwu7C74P3qXu57lH3w/sxK7kX3ovdiz8IH1QPcN2vHoIPYVbyAHwAe1g9osbCseoxrkfV4/Bx7FHeHoOPYU+op9ST8Gn2E+oZ9hPqWfYTvD7LPKWeg8+pcVxPq+fh89jTNF6AL2DP0BsPx2PWF+PgOGwcvYlwoprA9byaBCdhz9ObDCdjL9CbAqdg1hcT4ARsAr0XmUlwEtmLzBRoJS+qqepl9RJ8hT1Vvcqeir/KvKymw+lqGtcragacgb1CNhPOxKzWNDgNm0Y2G85Ws7hmqDlwDjaD7DX4Gma1ZsFZ2CyyucwcOAefO/w2V81Tr6v5cAF7nlrInocvZF5Xb8A31CKuBWoxXIwtIPOEnpjVWgQXYYvIlsAlyotrsVoKl2KLyZbBZZjV8oJemBfZcmYpXIovH35brlaolWoNXKNWc61Sa+FabBVvq+FqbDXuDb3VOq61aj1cj1nJOrgOW4dvhBvVBq71ahPchFnJBrgB26y2qO1wu9rGtVXtgDuwrbxtg9swH7VL7YS+bB+1m+2j9rB9eN3D7FJ+0E/t5fJV/tAf86URAAOw3fQCYSBmfbEX7sX20tsH96kgLn8VDIMxf3r74X4sgF4IDMGsL4JgEBZEL5QJhsFkoUwItJJQFabC1QEYwQ5TkewwPJIJVw7oUFFcESoaRmMRZDEwBrNaUTAKiyKLg3EqlitaxcN4LJosASZgVisWxmKxZIlMPIzHE4ffElWSSlHJMJWdpNLYSXgak6IOwoPKyZWq0mE6lkqWATMwq+WETsxJlgkzlYsrXWXBLCydLBtmY1bLBV2YiyyHyYJZeM7wW47KVXnqEMxn56oCdq4qZOfyWsjkKTd0qyKufFUMi7F8GiWwBCugVwpLMeuLIliEFdE7DA+rMq5iVQ7LsWJ6FbACK6FXCSsx64syWIaV0TvClMNysiNMJbSSI6pKVas6WKdquWpUPazHanirhbVYg2pSjbCZ3aBa2A14C9OkjsKjqpWrWbXBNqyZ7Bg8hlmtVtiKtZJ1wA7VztWmOmEn1kbWBbswq9UO27F2sm6mE3bi3cNv3apH9aqT8KQ6wXVc9cE+7DhvJ+AJrF+dVqfgGXa/Osvux88yp9U5eE4NcJ1Rg3AQO0N2Hp7HrNYAHMAGyIbgkLrANaguwovYINkleAmzWhfgBewC2WXmIryIXx5+u6z+D7aOYj6YGAAA","H4sIAAAAAAACEx2Kz0/ScRzGH76/v4gmiCaIJogmiCi/pG6d2to8tA40LbzUxLbaak6ZIQ5rIFZAB/PArCwWlMvSNl12sVWHLq1fW4e69Zf0fDs8r+d5fd6fEziHvJDBgrBkuiWsCIXqIparWVO+uizULuTEL5mcXJmdkO9mX4qfthJK+WFe+f68ruxt57TpSzPi+OJZMblyRyylJ6WRR7NK+tUNNfk4qk7sXNRuX62JxdIv6Vm+LE5V1uQ3B+/Vm7t5NdX4quQP9rT1ucvS7r1T8pUHSfnF/Ypc2j+pld6ltc9vz6ubHxJ6cqkghTfKyvzTupzamJZOH+4o2cMFNfjxmjb+bVXPrBal9ddT8uTWdSlVayj1zSfK3I8zSuJnUV373VD3/8xohb/zOmCCBDAilwCZlGkC30RSpCnQoJI6W+HSGQ1NZBPMXDospIVmXMykmWamNzMW0rBmtKAVR0gru4XLyrSijWyDjcsKO2mnGRcbaaPZ6O2MnTSsHR3oxFHSwe7gcjCd6CK74ORywEW6aMbFSTppTno34yIN60YPenGMdLN7uNxML/rIPni43PCSXppx8ZAemofez3hJw/oxgEEcJ33sAS4fM4ghcgh+Lh8CZIBmXPykn+anDzMB0rBhBDGKETLEDiLMDtLDzCiiZBQRrhBiZIwW4m2MHKMZvyJkhBbhLc7EyBg9/v8tjn/MsbSp0AIAAA==","H4sIAAAAAAACEx2LsUoDQRRF787svuwm2Ww2a53fsBNLG9MEBL8hXRAiioOMGEgZtrGxs7YUO8FYWqQIiJW/khOLe+6cee8daaylu9HChSS6lXtsbxXau+ShjW5+Ev3n4jpd35/6STj3x1er7DJu/Ev4SL++Jxbfz2y6m3UuNq/2/La1n98nW/+FXEqUSsTzcspghjn+PPSYKVcHFrSpS5t6tKlPG7M+yTWAA5W8ClWwwgr2hnCIddmuYY31uBnBEXa4LmGJldw0pIIVew2pYc2s+Z832gMa386NCAEAAA=="];var Tc={bus:["#166b82","M6 7Q6 4 9 4H15Q18 4 18 7V17H6ZM6 12H18M8 17V19M16 17V19M9 14.5h.1m5.9 0h.1"],station:["#2966ad","M7 6h10v10H7ZM7 12h10M9 16l-2 3m8-3 2 3M10 14h.1m3.9 0h.1"],attractions:["#8552aa","M4 10l8-5 8 5H4Zm2 8h12m-10-6v4m4-4v4m4-4v4"],gardens:["#369168","M12 4l-6 8h3l-4 4h14l-4-4h3ZM12 16v4"],food:["#d46a26","M6 5v6h5V5m-2.5 0v14M17 19V5q-4 3-3 8h3"],shops:["#537b95","M6 9h12l1 9H5Zm4 1V7a2 2 0 0 1 4 0v3"]};function Ku(i){function t(e){if(!Object.hasOwn(Tc,e)||i.hasImage(e))return;let[n,s]=Tc[e],r=document.createElement("canvas");r.width=r.height=48;let a=r.getContext("2d");a.scale(2,2),a.strokeStyle="white",a.lineWidth=1.7,a.fillStyle=n,a.beginPath(),a.arc(12,12,11,0,2*Math.PI),a.fill(),a.stroke(),a.lineCap=a.lineJoin="round",a.stroke(new Path2D(s)),i.addImage(e,a.getImageData(0,0,48,48),{pixelRatio:2})}i.on("style.load",()=>Object.keys(Tc).forEach(t)),i.on("styleimagemissing",({id:e})=>t(e))}function ju(i){let t=i.layers,e=t.findIndex(r=>r.id==="station");if(e<0)return;let n=t[e],s=["==",["get","class"],"railway"];t[e]={...n,id:"bus-stops",filter:["all",n.filter,["!",s]],layout:{...n.layout,"icon-image":["match",["get","class"],["bus","bus_station"],"bus","station"]}},n.filter=["all",n.filter,s],n.layout["text-anchor"]="right",n.layout["text-offset"]=[-1,0],t.push(n)}var Ko;function Qu(){return Ko||(Ko=import(new URL("vector-552e8a1aca.js",document.baseURI).href).then(async t=>(await t.start(),t)).catch(t=>{throw Ko=null,t})),Ko}function $u(i,t){let{zh:e,origin:n,select:s,error:r,ready:a}=t,o=(mt,It)=>e?It:mt,l=!!t.regional,c=0,h,f=0,u=!1,d;function g(){clearTimeout(d)}function y(mt,It){g(),!(S||It?.detail>1||!(Number.isFinite(mt.lat)&&Number.isFinite(mt.lon))||Math.abs(mt.lat)>85.05||Math.abs(mt.lon)>180)&&(++w,d=setTimeout(()=>{S||k(mt)},320))}function m(mt){for(let It of["dblclick","zoomstart","dragstart","touchstart","mousedown"])mt.on(It,g)}function p(mt){!l||S||I||(c=mt===1||mt===2?mt:0,h?.())}function M(mt){if(!l||S||I||u||!t.onDetail||!b)return;let It=b.getZoom(),kt=f;if(f=It,!(mt.originalEvent||mt.userZoom)||It<16.1-1e-6||It<=kt)return;let{lat:lt,lng:Dt}=b.getCenter().wrap();!Number.isFinite(lt)||!Number.isFinite(Dt)||Math.abs(lt)>85.05||(u=!0,queueMicrotask(()=>{!S&&!I&&t.onDetail({lat:lt,lon:Dt})===!1&&(u=!1)}))}let b,A,S=!1,E=n,x,w=0,F=!1,I=!1,D=null,H=!1,J=matchMedia("(prefers-reduced-motion:reduce)").matches,R=mt=>[mt.lon,mt.lat],O=t.saved||[],U,B,q=[];function z(){for(let mt of q)mt.remove();q=[]}function Z(){if(!U||S)return;z();let mt=[B(E)];for(let It of O){let kt=B(It);if(mt.some(Dt=>Math.hypot(Dt.x-kt.x,Dt.y-kt.y)<44))continue;mt.push(kt);let lt=document.createElement("button");lt.type="button",lt.className="mj-saved-pin",lt.ariaLabel=lt.title=[It.n,It.detail].filter(Boolean).join(" \xB7 "),lt.innerHTML='<svg width="32" height="38" viewBox="0 0 32 38" aria-hidden="true"><path fill="#145343" stroke="#fff" stroke-width="2" d="M16 36Q1 24 1 16a15 15 0 0 1 30 0Q31 24 16 36Z"/><path fill="#fff3d2" d="M11 9h10v14l-5-3.5-5 3.5z"/></svg>',lt.onclick=Dt=>{Dt.stopPropagation(),S||k(It)},q.push(U(It,lt))}}function Q(mt){O=mt,Z()}let j=document.createElement("div");j.className="mj-drop",j.setAttribute("aria-hidden","true"),j.innerHTML='<svg width="39" height="47" viewBox="0 0 39 47"><path fill="#d94e36" stroke="#fff" stroke-width="2.4" d="M19.5 44C13 35 3 25 3 18a16.5 16.5 0 0 1 33 0c0 7-10 17-16.5 26Z"/><circle fill="#fff" cx="19.5" cy="18" r="6"/></svg>';function ut(mt,It=!1){if(++w,g(),E=mt,Z(),I){D?.set(mt,It);return}A?.setLngLat(R(mt)),It&&b&&b.easeTo({center:R(mt),zoom:Math.max(b.getZoom(),15.1),duration:J?0:340})}function k(mt){ut(mt),s(mt)}let ot=[],pt;function Lt(mt){let It=mt.layers.find(kt=>kt.id==="water")?.paint["fill-color"];i.style.background=typeof It=="string"?It:"#6aa9c1"}function ct(){if(!(S||I)){ot=[...i.parentElement?.children||[]].filter(mt=>mt!==i&&mt.matches("iframe,canvas")&&mt.style.visibility!=="hidden");for(let mt of ot)mt.style.visibility="hidden"}}function Vt(){clearTimeout(pt);for(let mt of ot)mt.style.visibility="";ot=[]}function he(){!S&&!H&&(H=!0,clearTimeout(x),a(),l&&(pt=setTimeout(ct,J?0:400)))}async function zt(){if(S||I)return;if(I=!0,H=!1,U=null,z(),g(),clearTimeout(x),Vt(),l){A?.remove(),b?.remove(),b=A=h=null,queueMicrotask(()=>{S||(t.onUnavailable||r)?.()});return}let mt=b?.getCenter(),It=b?.getZoom();A?.remove(),b?.remove(),b=A=null;try{let kt=await Cx();if(S)return;let lt=ee=>[ee.lat,ee.lon],Dt=document.createElement("div");Dt.className="mj-fallback",i.append(Dt);let Bt=kt.map(Dt,{zoomControl:!1,attributionControl:!1,zoomAnimation:!1}).setView(mt?[mt.lat,mt.lng]:lt(t.center||E),Math.round((It||t.zoom||15.5)+1)),Fe=kt.marker(lt(E),{interactive:!1,icon:kt.divIcon({html:j.innerHTML,className:"mj-drop",iconSize:[39,47],iconAnchor:[19,46]})}).addTo(Bt);B=ee=>Bt.latLngToContainerPoint(lt(ee)),U=(ee,_e)=>(kt.DomEvent.disableClickPropagation(_e),kt.marker(lt(ee),{interactive:!1,keyboard:!1,icon:kt.divIcon({html:_e,className:"mj-saved-wrap",iconSize:[44,44],iconAnchor:[22,42]})}).addTo(Bt)),Bt.on("zoomend",Z),Z(),D={destroy(){clearTimeout(Bt.scrollWheelZoom?._timer),Bt.remove()},set(ee,_e){Fe.setLatLng(lt(ee)),_e&&Bt.setView(lt(ee),Math.max(Bt.getZoom(),16))},zoom:ee=>Bt.setZoom(Bt.getZoom()+ee)};let me=kt.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19});me.on("tileload",he),x=setTimeout(()=>{!S&&!H&&r()},8500),me.addTo(Bt),m(Bt),Bt.on("click",ee=>{let _e=ee.latlng.wrap();y({lat:_e.lat,lon:_e.lng,n:o("Dropped pin","\u5730\u56FE\u6807\u8BB0"),exact:!0},ee.originalEvent)})}catch{S||r()}}async function de(){try{if(!window.WebGL2RenderingContext||navigator.connection?.saveData)return zt();let mt=await Qu();if(S||I)return;let It=()=>mt.style(e,!1,l?{time:c,lang:t.lang}:void 0),kt=It(),lt=c;l?Lt(kt):ju(kt);let Dt=l?{pitch:47,maxPitch:61,bearing:Number.isFinite(t.bearing)?t.bearing:0}:{};b=new mt.Map({container:i,style:kt,center:R(t.center||n),zoom:t.zoom??(l?14.3:15.5),minZoom:1,maxZoom:20,pitchWithRotate:l,dragRotate:l,touchPitch:l,...Dt,attributionControl:!1,fadeDuration:140,maxTileCacheSize:65,pixelRatio:Math.min(l?1.65:2,devicePixelRatio),localIdeographFontFamily:"sans-serif",cancelPendingTileRequestsWhileZooming:!0}),Ku(b),m(b),l?(f=b.getZoom(),t.onRegionalMap?.(b),b.on("zoomend",M),b.once("style.load",()=>{S||I||(h=()=>{if(!(lt===c||!b))try{let Bt=It();b.setLight(Bt.light),b.setSky(Bt.sky),Bt.layers.forEach((Fe,me)=>{for(let[ee,_e]of Object.entries(Fe.paint))JSON.stringify(_e)!==JSON.stringify(kt.layers[me].paint[ee])&&b.setPaintProperty(Fe.id,ee,_e)}),kt=Bt,lt=c,Lt(Bt)}catch{queueMicrotask(zt)}},h())})):b.touchZoomRotate.disableRotation(),A=new mt.Marker({element:j,anchor:"bottom"}).setLngLat(R(E)).addTo(b),l||(B=Bt=>b.project(R(Bt)),U=(Bt,Fe)=>new mt.Marker({element:Fe,anchor:"bottom"}).setLngLat(R(Bt)).addTo(b),b.on("zoomend",Z),Z()),b.on("webglcontextlost",()=>queueMicrotask(zt)),b.on("error",Bt=>{(l||!H)&&!Bt.tile&&!/glyph|fontstack/i.test(Bt.error?.message||"")&&queueMicrotask(zt)}),b.on("sourcedata",Bt=>{Bt.sourceId==="world"&&Bt.tile&&Bt.sourceDataType==="content"&&Bt.tile.state==="loaded"&&(F=!0),F&&!I&&he()}),b.on("idle",()=>{S||I||(F||b.queryRenderedFeatures().some(Bt=>Bt.source==="world"))&&he()}),b.on("click",Bt=>{let Fe=Bt.lngLat.wrap(),{x:me,y:ee}=Bt.point,_e=b.queryRenderedFeatures([[me-8,ee-8],[me+8,ee+8]]).filter(N=>N.geometry.type==="Point"&&["poi","place"].includes(N.sourceLayer)),Ke={lat:Fe.lat,lon:Fe.lng,n:o("Dropped pin","\u5730\u56FE\u6807\u8BB0"),exact:!0};for(let N of _e){let Pe=N.properties,be=l&&t.lang&&Pe["name:"+t.lang.split("-")[0]]||Pe[e?"name:zh":"name:en"]||Pe.name;if(!be)continue;let[Ee,At]=N.geometry.coordinates;Ke={n:String(be).slice(0,112),lat:At,lon:(Ee+540)%360-180,exact:N.sourceLayer==="poi"};break}y(Ke,Bt.originalEvent)})}catch{zt()}}return x=setTimeout(zt,14e3),de(),{set:ut,setTime:p,setSaved:Q,zoom:mt=>I?D?.zoom(mt):b?.zoomTo(b.getZoom()+mt,{duration:J?0:230},{userZoom:l&&mt>0}),locate(){g();let mt=++w,It=()=>{S||mt!==w||t.notify(o("Location unavailable. Tap a point on the map.","\u65E0\u6CD5\u5B9A\u4F4D\uFF0C\u8BF7\u76F4\u63A5\u5728\u5730\u56FE\u4E0A\u9009\u70B9\u3002"))};if(!navigator.geolocation){It();return}t.notify(o("Finding your location\u2026","\u5B9A\u4F4D\u4E2D\u2026")),navigator.geolocation.getCurrentPosition(kt=>{if(S||mt!==w)return;let lt=kt?.coords;if(!Number.isFinite(lt?.latitude)||Math.abs(lt.latitude)>85.05||!Number.isFinite(lt.longitude)||Math.abs(lt.longitude)>180||!Number.isFinite(lt.accuracy)||lt.accuracy<0||lt.accuracy>500){It();return}let Dt={n:o("My location","\u6211\u7684\u4F4D\u7F6E"),lat:lt.latitude,lon:lt.longitude,exact:!1};ut(Dt,!0),s(Dt),t.notify(o("Accuracy \xB1 ","\u7CBE\u5EA6\u7EA6 \xB1 ")+Math.round(lt.accuracy)+" m")},It,{timeout:9e3,enableHighAccuracy:!0,maximumAge:15e3})},destroy(){S=!0,Vt(),z(),U=null,h=null,g(),clearTimeout(x),A?.remove(),b?.remove(),D?.destroy(),i.replaceChildren()}}}var jo;function Cx(){if(!jo){let i=t=>new Promise((e,n)=>{let s=document.createElement(t?"link":"script");t?(s.rel="stylesheet",s.href="vendor/leaflet.css"):s.src="vendor/leaflet.js",s.onload=e,s.onerror=()=>{s.remove(),n(Error("map library"))},document.head.append(s)});jo=Promise.all([i(!0),i(!1)]).then(()=>window.L).catch(t=>{throw jo=null,t})}return jo}var ef='<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',Rx="\xA9 "+ef,Px='<a href="https://openfreemap.org/" target="_blank" rel="noopener">OpenFreeMap</a> \xA9 <a href="https://openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> Data from '+ef,tf={en:"Map credits",zh:"\u5730\u56FE\u6765\u6E90","zh-Hant":"\u5730\u5716\u4F86\u6E90",ja:"\u5730\u56F3\u306E\u51FA\u5178",ko:"\uC9C0\uB3C4 \uCD9C\uCC98",fr:"Sources de la carte",es:"Fuentes del mapa",de:"Kartenquellen",pt:"Fontes do mapa"};function Ix(i){let t=i.documentElement;try{t=i.defaultView.top.document.documentElement}catch{}return t.dataset.mjVectorCredited?!1:(t.dataset.mjVectorCredited="1",!0)}function nf(i,t,e,n){let s=i.ownerDocument;if(!s.getElementById("mj-credit-style")){let S=s.createElement("style");S.id="mj-credit-style",S.textContent=`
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
  `,s.head.append(S)}i.classList.add("map-sources");let r=s.createElement("button"),a=s.createElement("div"),o=s.createElement("span");r.type="button",r.className="source-tap",r.title=tf[e]||tf.en,r.setAttribute("aria-label",r.title),r.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.3"/><path d="M12 11v5M12 7.8v.2" stroke-width="2.4"/></svg>',t.classList.add("source-copy"),t.id="mj-credit-links",r.setAttribute("aria-controls",t.id),a.className="source-line",a.append(o),i.append(r,t),n.append(a);let l,c=!1,h=!1;function f(){if(a.hidden)return;let S=s.defaultView.getComputedStyle(a),E=a.clientWidth-parseFloat(S.paddingLeft)-parseFloat(S.paddingRight);o.style.transform="scaleX("+Math.min(1,Math.max(0,E)/Math.max(1,o.offsetWidth))+")"}let u=new ResizeObserver(f);u.observe(a);function d(){clearTimeout(l),c||a.classList.add("is-off")}function g(S){d(),t.hidden=!S,c&&(a.hidden=S||i.hidden),r.setAttribute("aria-expanded",String(S))}function y(){g(!1)}function m(S=!1,E=!1){if(!S&&E===!0){if(!i.hidden)return;h=!0,c=!1,i.hidden=!1,g(!1),a.hidden=!0;return}!h&&!i.hidden&&c===S||(h=!1,c=S,i.hidden=!1,g(!1),a.hidden=!c&&!Ix(s),!a.hidden&&(o.innerHTML=c?Rx:Px,a.classList.toggle("source-short",c),a.classList.remove("is-off"),f(),c||(l=setTimeout(()=>{a.contains(s.activeElement)||d()},5e3))))}function p(){i.hidden=!0,y(),a.hidden=!0}function M(S){i.contains(S.target)||a.contains(S.target)||S.type==="keydown"&&!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","+","-","="].includes(S.key)||y()}a.addEventListener("focusout",S=>{a.contains(S.relatedTarget)||d()}),r.onclick=S=>{S.stopPropagation(),g(t.hidden)},i.addEventListener("keydown",S=>{S.key==="Escape"&&!t.hidden&&(S.stopPropagation(),S.preventDefault(),y(),r.focus({preventScroll:!0}))});let b=["pointerdown","wheel","keydown"],A={capture:!0,passive:!0};for(let S of b)n.addEventListener(S,M,A);return p(),{show:m,close:y,hide:p,destroy(){clearTimeout(l),u.disconnect(),a.remove();for(let S of b)n.removeEventListener(S,M,A)}}}var Lx={tower:[[148,20,29],[246,10,22],[333,0,21]],paris:[[58,38,38],[114,22,29],[279,9,26],[330,0,20]],sky:[[348,34,44],[445,23,32],[634,0,35]],toronto:[[351,32,43],[441,11,29],[553,0,30]],sapporotower:[[24,14,11],[93,10,13],[144,0,11]],empire:[[381,5,28],[443,0,22]]};function sf(i,t){let n=new De(new Float32Array(2940),3),s=new De(new Float32Array(980*4),4),r=new ze,a={value:0};r.setAttribute("position",n),r.setAttribute("lamp",s);let o=new $e({uniforms:{night:t,pixels:a},transparent:!0,depthWrite:!1,blending:ji,vertexShader:`attribute vec4 lamp;uniform float night,pixels;varying vec3 tint;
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
  }`}),l=new vr(r,o);l.visible=!1,l.frustumCulled=!1,i.add(l);let c=0;function h(f,u,d,g,y,m,p){c!==980&&(n.setXYZ(c,f,u,d),s.setXYZW(c,y,m,p,g),c++,n.needsUpdate=s.needsUpdate=!0)}return{tower(f,u,d,g){for(let[y,m,p]of Lx[f]||[]){if(!m){h(u,y,d,p,.99,.14,.055);continue}for(let M=0;M<4;M++){let b=g+Math.PI*M*.5;h(u+Math.sin(b)*m,y,d+Math.cos(b)*m,p,.88,.46,.17)}}},street(f,u,d,g,y){y?h(f,u,d,g,.9,.035,.007):h(f,u,d,g,.86,.55,.28)},draw(f){l.visible=t.value>.02&&c>0,l.visible&&(a.value=f*1.27,r.setDrawRange(0,c))},clear(){c=0,l.visible=!1},dispose(){i.remove(l),o.dispose(),r.dispose()}}}var Dx=5,rf={sky:{flood:0,lamps:[{on:"core",within:11,from:0,to:497,colour:[.2,.42,.74]},{on:"faces",from:497,colour:[.48,.5,.52]}],pool:[40,[.05,.1,.18]]},osaka:{flood:0,lamps:[{on:"walls",from:13,fade:26,colour:[.4,.44,.48]},{on:"walls",from:0,to:13,fade:16,colour:[.3,.32,.35]}],pool:[46,[.14,.155,.17]]}};function af(i,t,e){let n=rf[i],s=t.length/3,r=new Uint8Array(s*4);for(let o=3;o<s*4;o+=4)r[o]=255;if(!n)return r;let a=Math.round(255*n.flood);for(let o=0;o<s;o+=3){let l=o*3,c=t[l],h=t[l+1],f=t[l+2],u=t[l+3]-c,d=t[l+4]-h,g=t[l+5]-f,y=t[l+6]-c,m=t[l+7]-h,p=t[l+8]-f,M=d*p-g*m,b=g*y-u*p,A=u*m-d*y,S=Math.hypot(M,b,A)||1,E=Math.abs(b)/S,x=Math.min(1,Math.max(0,1.25-1.6*E));for(let w=o;w<o+3;w++){let F=t[w*3],I=t[w*3+1],D=t[w*3+2],H=w*4,J=0,R=0,O=0;for(let U of n.lamps){if(I<U.from-.01||I>(U.to??1e9)+.01)continue;let B=x;if(U.on==="core"){if(e[o/3]!==Dx||Math.hypot(F,D)>U.within)continue}else U.on==="walls"&&(B*=Math.exp(-(I-U.from)/U.fade));J+=U.colour[0]*B,R+=U.colour[1]*B,O+=U.colour[2]*B}r[H]=Math.round(255*Math.min(1,J)),r[H+1]=Math.round(255*Math.min(1,R)),r[H+2]=Math.round(255*Math.min(1,O)),r[H+3]=a}}return r}function of(i,t){let e=rf[i]?.pool;if(!e)return null;let[n,[s,r,a]]=e,o=new Sr(1,40).rotateX(-Math.PI/2),l=new $e({transparent:!0,depthWrite:!1,blending:ji,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{night:t},vertexShader:"varying vec2 at;void main(){at=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float night;varying vec2 at;void main(){float k=1.-smoothstep(.34,1.,length(at));gl_FragColor=vec4(vec3(${s.toFixed(3)},${r.toFixed(3)},${a.toFixed(3)})*(k*k*night),1.);}`}),c=new Ye(o,l);return c.scale.setScalar(n),c.renderOrder=1,c.userData.ownsMaterial=!0,c.userData.pool=!0,c.raycast=()=>{},c.visible=!1,c}var lf=-17.3*Math.PI/180,cf=.83,Ec=.51,dn={id:"kanazawa",lat:36.565695,lon:136.65958,yaw:lf,azimuth:cf,elevation:Ec};function hf(i){return i.model===dn.id?{...i,lat:dn.lat,lon:dn.lon,pin:i}:i}function Cc(i,t,e,n){let s=Math.tan(n*Math.PI/360)/t,r=Math.max(96,i-e.left-e.right)*.87*s,a=Math.max(96,t-e.top-e.bottom)*.82*s,o=cf-lf,l=Math.sin(o),c=Math.cos(o),h=Math.sin(Ec),f=Math.cos(Ec),u=130;for(let d of[-17,19])for(let g of[-53,52])for(let y of[-15,15]){let m=d*l+g*c;u=Math.max(u,m*f+y*h+Math.max(Math.abs(d*c-g*l)/r,Math.abs(y*f-m*h)/a))}return Math.min(1600,u)}var Xs={lat:35.64001,lon:139.86219,height:30.7,radius:48,model:"kasai"};function uf(i,t,e,n,s){let r=[],a=[],o=[],l=Math.PI,c=l/4,h=new Yt,f=(R,O,U)=>[Math.sin(R)*O,U,-Math.cos(R)*O];function u(R,O,U,B,q,z=0){h.setHex(q);let Z=h.toArray().map(j=>Math.round(j*255)),Q=U.every((j,ut)=>Math.abs(j-B[ut])<1e-6);for(let j of Q?[R,O,U]:[R,O,U,U,B,R])r.push(...j),a.push(...Z),o.push(z,0)}function d(R,O,U,B,q=0){let z=new V(...R),Z=new V(...O),Q=Z.clone().sub(z).normalize(),j=Q.clone().cross(Math.abs(Q.y)>.97?new V(1,0,0):new V(0,1,0)).normalize(),ut=Q.clone().cross(j),k=[j,ut,j.clone().negate(),ut.clone().negate()],ot=ct=>k.map(Vt=>ct.clone().addScaledVector(Vt,U*.66).toArray()),pt=ot(z),Lt=ot(Z);for(let ct=0;ct<4;ct++){let Vt=(ct+1)%4;u(pt[ct],pt[Vt],Lt[Vt],Lt[ct],B,q)}}let g=14804968,y=4020321,m=13091253,p=5474200,M=9.7,b=50,A=-.27;for(let R=0;R<96;R++){let O=A+l*R/48,U=O+l/48,B=R<12||R>=84,q=(z,Z,Q,j,ut,k=0)=>u(f(O,z,Z),f(U,z,Z),f(U,Q,j),f(O,Q,j),ut,k);q(49.6,0,49.6,1.3,7564641),q(49.6,1.3,49.6,8.75,3626597,4),q(b,4.2,b,5.1,m),q(49.6,5.1,b,5.1,g),q(b,8.68,b,9.55,m),q(b,9.55,49.75,M,g),q(49.75,M,49.44,M,15459015),q(49.44,M,0,M,B?13880251:3309456,B?3:1),R%2===0&&d(f(O,49.74,.4),f(O,49.74,8.9),.58,m),B&&(d(f(O,49.2,M),f(O,49.2,10.82),.1,g),d(f(O,49.2,10.82),f(U,49.2,10.82),.135,g),R%3===0&&q(48.7,M+.04,49,M+.04,16770476,6))}for(let R of[-1,1]){let O=A+R*c;d(f(O,13,M),f(O,49.5,M),.48,g),d(f(O,14,10),f(O,49.1,10),.14,16764562,6)}function S(R,O,U,B=6){let[q,,z]=f(R,O,0),Z=(Q,[j,ut])=>[q+ut*Math.sin(Q*2*l/B),M+j,z+ut*Math.cos(Q*2*l/B)];for(let Q=1;Q<U.length;Q++){let j=U[Q-1],ut=U[Q];for(let k=0;k<B;k++)u(Z(k,j),Z(k+1,j),Z(k+1,ut),Z(k,ut),ut[2],ut[3])}}for(let R of[-1,1])for(let O of[22,33,44])S(A+R*.69,O,[[0,.16],[.26,.15,y],[.3,.072,m],[2.45,.072,y],[2.52,.18,g],[2.82,.18,16775379,6],[2.89,.23,y],[2.97,0,y]]);for(let[R,O,U,B]of[[-.05,18,1.68,15984059],[0,18.3,1.8,3559784],[.043,18.16,1.21,12799287],[.32,28,1.65,12146745],[.35,28.3,1.7,15787994],[-.26,37,1.73,3305602],[-.284,37.3,1.56,14598502]])S(A+R,O,[[0,.13],[U*.43,.16,2834769],[U*.44,.24,B],[U*.79,.24,B],[U*.83,.12,B],[U*.92,.16,14395267],[U*.97,.15,4337441],[U,0,4337441]]);let E=Math.sqrt(560/(2*Math.SQRT2)),x=13.6,w=30.7,F=R=>A+(R-.5)*c,I=(R,O,U=0)=>f(R,(E-U)*Math.cos(O*l/24),x+(w-x-U)*Math.sin(O*l/24)),D=(R,O,U)=>R.map((B,q)=>B+(O[q]-B)*U);for(let R=0;R<8;R++){let O=F(R),U=F(R+1),B=(q,z,Z,Q,j,ut=0)=>u(f(O,q,z),f(U,q,z),f(U,Z,Q),f(O,Z,Q),j,ut);if(B(E+.25,9.63,E+.25,10.22,6518915),B(E-.48,10.22,E-.48,x,p,4),B(E+.2,x-.48,E+.2,x+.05,g,5),B(E-.5,x-.49,E+.2,x-.49,16503700,6),!R){let q=(z,Z)=>D(f(O,E+.04,Z),f(U,E+.04,Z),z);u(q(.24,M),q(.76,M),q(.76,12.48),q(.24,12.48),1980481);for(let z=0;z<=4;z++)d(q(.24+z*.13,M),q(.24+z*.13,12.5),.11,g);d(q(.21,12.59),q(.79,12.59),.22,g,6)}for(let q=0;q<4;q++){let z=Z=>D(f(O,E-.3,Z),f(U,E-.3,Z),q/4);d(z(10.15),z(x),.2,g)}for(let q=0;q<12;q++){let z=I(O,q),Z=I(U,q),Q=I(U,q+1),j=I(O,q+1),ut=q<7?6:q<10?4:2;for(let k=0;k<ut;k++){let ot=k/ut,pt=(k+1)/ut;u(D(z,Z,ot),D(z,Z,pt),D(j,Q,pt),D(j,Q,ot),(q*11+k*13+R*19)%7<2?7777724:4422028,2),k&&d(D(z,Z,ot),D(j,Q,ot),.09,y,5)}if(d(z,Z,.114,y,5),d(z,j,.36,g,5),q<10){let k=ot=>f(O,(E+.57)*Math.cos(ot*l/24),x+(w-x)*Math.sin(ot*l/24));d(k(q),k(q+1),.175,g,5),d(k(q),j,.108,g,5)}}}let H=new un({vertexColors:!0,side:Xe});H.shadowSide=Je,H.onBeforeCompile=R=>{s(R),Object.assign(R.uniforms,{dark:t,dusk:e,grain:{value:n}}),R.vertexShader=`varying vec3 pLocal;varying float kind;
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
  #include <opaque_fragment>`)};let J=i(new Float32Array(r),new Uint8Array(a),new Float32Array(o),null,H);return J.userData.ownsMaterial=!0,J.userData.roundStand=!0,J}function Rc(i,t,e,n){let s=new Bn,r=[],a=t;if(!a?.geometry?.attributes.position)return()=>{};let o=a.geometry,l=o.attributes.position;o.computeBoundingBox();let c=o.boundingBox,h=c.getSize(new V),f=h.y,u=!a.userData.roundStand&&Math.max(h.x,h.z)>f*2.4,d=Number.isFinite(e)?e:f*2.52,g=0;for(let j=0;j<l.count;j++)l.getY(j)>c.min.y+f*.115||(g=Math.max(g,Math.hypot(l.getX(j),l.getZ(j))));let y=Math.max(g*1.13,Math.min(d*.123,f*.699),f*.251),m=u?Math.max(h.x*.99,y*.3):y,p=y,M=Math.min(m,p);s.position.copy(a.position),s.rotation.y=a.rotation.y,s.scale.set(m,M,p);for(let j of n)j.visible&&(r.push(j),j.visible=!1);let b=i.fog,A=b?.density;A!=null&&(b.density=13e-5);let S=new Ye(new ti(2,2),new $e({depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 p; void main(){ p=uv;gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`
   varying vec2 p;
   void main(){
    vec2 delta=(p-vec2(.52,.537))*vec2(.82,1.);
    vec3 paper=mix(vec3(.12,.205,.216),vec3(.39,.53,.542),smoothstep(.06,.92,p.y));
    paper=mix(paper,vec3(.974,.741,.483),.838*exp(-dot(delta,delta)*6.8));
    paper+=vec3(.152,.139,.096)*smoothstep(.1,.93,p.x)*smoothstep(.2,1.,p.y);
    paper+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)*.013;
    gl_FragColor=vec4(paper,1.);
    #include <colorspace_fragment>
   }`}));S.frustumCulled=!1,S.renderOrder=-1e3,s.add(S);let E=new Ye(new ti(4.6,4.6),new $e({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p; void main(){ p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
   varying vec2 p;
   void main(){
    vec2 v=(p-.5)*4.6;
    float a=.58*(1.-smoothstep(.79,1.16,length(v)))+.46*exp(-1.37*dot(v-.095,v-.095));
    gl_FragColor=vec4(.012,.021,.026,a);
    #include <colorspace_fragment>
   }`}));E.rotation.x=-Math.PI/2,E.position.y=-.222,s.add(E);let x=13931844,w=16767879,F=1193020,I=1922656,D=[],H=[],J=new Yt,R=(j,ut,k)=>[k*Math.sin(j),ut,k*Math.cos(j)];function O(j,ut,k,ot){D.push(...j,...ut,...k),J.set(ot);for(let pt=0;pt<3;pt++)H.push(J.r,J.g,J.b)}function U(j,ut,k,ot,pt){O(j,ut,k,pt),O(j,k,ot,pt)}let B=[[.868,-.219],[.91,-.199,F],[.922,-.173,x],[.978,-.162,F],[1,-.14,I],[1,-.055,F],[.998,-.044,w],[1.01,-.031,x],[1.01,-.018,16368747],[.99,-.005,w],[.979,-.005,F],[.972,-.001,11892787],[.902,-.001,2249304],[.891,-.001,w],[.867,-.001,I],[.85,-.001,x],[.705,-.001,3630439],[.46,-.001,3168091]],q=144;for(let j=0;j<q;j++){let ut=j*Math.PI*2/q,k=(j+1)*Math.PI*2/q;for(let ot=1;ot<B.length;ot++){let[pt,Lt]=B[ot-1],[ct,Vt,he]=B[ot];U(R(ut,Lt,pt),R(k,Lt,pt),R(k,Vt,ct),R(ut,Vt,ct),ot===5&&j%2===0?I:he)}if(O(R(ut,-.001,.46),R(k,-.001,.46),[0,-.001,0],2509648),O(R(k,-.219,.868),R(ut,-.219,.868),[0,-.219,0],F),j%2===0){let ot=j%6===0?.906:.93;U(R(ut-.006,.001,ot),R(ut+.006,.001,ot),R(ut+.006,.001,.957),R(ut-.006,.001,.957),j%6===0?w:x)}}let z=new ze;z.setAttribute("position",new Ue(D,3)),z.setAttribute("color",new Ue(H,3)),z.computeVertexNormals();let Z=new Ye(z,new qi({vertexColors:!0,shininess:31,specular:3286552,side:Xe}));Z.receiveShadow=!0,s.add(Z);let Q=new Zi(16768432,1.62);return Q.position.set(1.22,1.16,-1.81),s.add(Q,Q.target),i.add(s),()=>{if(s.parent){i.remove(s);for(let j of r)j.visible=!0;A!=null&&i.fog===b&&b.density===13e-5&&(b.density=A);for(let j of[Z,E,S])j.geometry.dispose(),j.material.dispose();Q.dispose()}}}var ff="YgHBApkArvdSA5kATvhUA9kATvjEAtkArvdYAywBTvjHAiwBrvdwA6ADTvjfAkIDrvdqA5kAf/lsA9kAf/lwAywBf/mIA7oDf/lqA5kAgfxqA5kAfwNsA9kAfwNsA9kAgfxwAywBfwNwAywBgfyIA60DfwOIA7gDgfxmA5kAgQYkA5kAngcnA9kAngdpA9kAgQYrAywBngdtAywBgQZCAw0DngeEA2wDgQacApkAUgifAtkAUgikAiwBUgi6AtgCUgiPApkAf/mPAn4BmPmPAjYC3PmPApkCZPqPAsACAPuPApkCnPuPAjYCJPyPAn4BaPyPApkAgfyVA34BmPmVAzYC3PmVA5kCZPqVA8ACAPuVA5kCnPuVAzYCJPyVA34BaPyIA7oDmPmIA7oD3PmIA7kDZPqIA7kDAPuIA7gDnPuIA7gDJPyIA7gDaPyzAogCAPt4A4gCAPt4A10CovuzAl0CovuAAxsCAPuAA/4BbPuQA0QBAPt4A+YBGfyzAuYBGfyAA7ABuvuEA+sBYPuEA6QBp/t4A0QBRPyzAkQBRPyAA0QB1/t4A6IAGfyzAqIAGfyAA9kAuvuEA0QBwfuEA+QAp/t4AysAovuzAisAovuAA4oAbPt4AwAAAPuzAgAAAPuAA20AAPuEA50AYPuEA4MAAPt4AysAXvqzAisAXvqAA4oAlPp4A6IA5/mzAqIA5/mAA9gARvqEA50AoPqEA+MAWfp4A0QBvPmzAkQBvPmAA0QBKfp4A+YB5/mzAuYB5/mAA7ABRvqEA0QBP/qEA6QBWfp4A10CXvqzAl0CXvqAA/4BlPqEA+sBoPqEAwUCAPu0AgYAg/p8AwYAovp8AwYAXvu0AgYAffuPApkAfwOPAn4BmAOPAjYC3AOPApkCZASPAsACAAWPApkCnAWPAjYCJAaPAn4BaAaPApkAgQaVA34BmAOVAzYC3AOVA5kCZASVA8ACAAWVA5kCnAWVAzYCJAaVA34BaAaIA6sDmAOIA6YD3AOIA5sDZASIA48DAAWIA4IDnAWIA3cDJAaIA3IDaAazAogCAAV4A4gCAAV4A10CogWzAl0CogWAAxsCAAWAA/4BbAWQA0QBAAV4A+YBGQazAuYBGQaAA7ABugWEA+sBYAWEA6QBpwV4A0QBRAazAkQBRAaAA0QB1wV4A6IAGQazAqIAGQaAA9kAugWEA0QBwQWEA+QApwV4AysAogWzAisAogWAA4oAbAV4AwAAAAWzAgAAAAWAA20AAAWEA50AYAWEA4MAAAV4AysAXgSzAisAXgSAA4oAlAR4A6IA5wOzAqIA5wOAA9gARgSEA50AoASEA+MAWQR4A0QBvAOzAkQBvAOAA0QBKQR4A+YB5wOzAuYB5wOAA7ABRgSEA0QBPwSEA6QBWQR4A10CXgSzAl0CXgSAA/4BlASEA+sBoASEAwUCAAW0AgYAgwR8AwYAogR8AwYAXgW0AgYAfQWWAnADrvcnA84DTvg/A+gDcPmIA7oDcPk/A+EDOQOIA7MDOQM/A58DcgaIA3EDcgb5AjsDngdxAgYDUggAAIcDrvcAAOUDTvgAAP8DcPkAAPgDOQMAALYDcgYAAFIDngcAAB0DUgg/A+cDqfoxAwgEufoxAwkEivmSAm4FYvuTAm0Fofp+ApsFd/t/ApoFxPo/A+cDAfsxAwgEDfuSAm4FmPt+ApsFqvs/A+QDff4wAwUEbf6QAnAFvv17Ap0FqP0/A+QD8v4wAwUE3/6PAnAFB/57Ap0F7P0/A+EDvgIwAwMEiwKNAnIFXgB4AqAFGQAwAwMEAgOMAnIFqgB4AqAFXwD7AuoDcPlLApsFxPoAAKwFxPr7AuMDOQNEAqEFXwAAALIFXwAWAs8F6PoIAtQFUwAAANwF6PoAAOAFUwAAAJkArvcAANkArvcAACwBrvcAAEIDrvcAAM8BpvcTAc8BpvcpAV8CpvcAAF8CpvcAAPUBofe7APUBofe7AEQCofcAAEQCofd2AaoCofe1AqoCofe/Ah0Dofd2AR0DoffzAd8CnvejAt8CnveUAv8CnvfzAf8CnvftAqoCofftAh0DofeCA9sCYviCAzYDYvgAAKUCpfd1AaUCpfd1AbsCpfcAALsCpfcAABoBoffyARoBofc5AlwBofcAAFwBofcAABQBn/cgAhQBn/cCAiUBn/cAACUBn/cAAGQCpfdsAGQCpfdnAHgCpfcAAHgCpfcAALYFQvp3AqAFX/p2AqoFxPoAALsFxPoAAJAFQvp3AoIFX/oAAJYFPvrPAJAFRvrPAKMFRvoAAKoFPvp2AowFxPoAAJYFxPreAeAApfdnAuAApfdjAhABpffeARABpfcAAJkAUggAANkAUggAACwBUggAANgCUggAAOAAWwhCAuAAWwjeAeoBWwgAAOoBWwgAAO8AXwgoAu8AXwgdAgcBXwgAAAcBXwgAADECXAjTATECXAggAooCXAgAAIoCXAgAAGoCYAjFAWoCYAjdAX8CYAgAAH8CYAgAAEcBYwjDAEcBYwjDAJkBYwgAAJkBYwhOAYUCYQizApACYQiqAvECYQjEAeYCYQhWA8kCmQdPAw0DmQePA28D/PyPA4YD/PyPA4YDjP2PA28DjP2PA28D2QCPA4YD2QCPA4YDaQGPA28DaQF0AyYB/f50AyYBDP+OA7UDDP+OA7UD/f51Ay0Bnvx8A1wBlPx8A1wBYgN1Ay0BWAMCAxAE3QEIA4oE1wEGBIcE5wEUBBwE6wHAA04EgQIAAAUA0Ph8AgUAcPnGAgUAavrGAgUAfQV1AgUARQYAAAUAHAcAAKoArvexAqoArvexAqoAUggAAKoAUggGAwIBBgMBAAEFBAIBBQIDAAcGBAAHBAUGAgkIBgIIAQEECgkBBAkCAAYLCgAGCgQGDw4NBg8NDAEREA4BEQ4PABMSEAATEBEGFxYVBhcVFAEZGBYBGRYXABsaGAAbGBkGFh0cBhYcFQEYHh0BGB0WABofHgAaHhgGKCAhBiEiIwYjJCUGJSYnBicoIQYhIyUGISUnBggpIQYIISAGKSoiBikiIQYqKyMGKiMiBissJAYrJCMGLC0lBiwlJAYtLiYGLSYlBi4vJwYuJyYGLwwoBi8oJwAICzAACDApACkwMQApMSoAKjEyACoyKwArMjMAKzMsACwzNAAsNC0ALTQ1AC01LgAuNTYALjYvAC82EwAvEwwEOjk4BDo4NwQ5PDsEOTs4BTs8PQQ/PjkEPzk6BD5APAQ+PDkFQEJBBUBBPAtBQj0EREM+BEQ+PwRDRUAEQ0A+BUBFPQRHRkMER0NEBEZIRQRGRUMFSEpJBUhJRQtJSj0ETEtGBExGRwRLTUgES0hGBUhNPQRPTksET0tMBE5QTQROTUsFUFJRBVBRTQtRUj0EVFNOBFROTwRTVVAEU1BOBVBVPQRXVlMEV1NUBFZYVQRWVVMFWFpZBVhZVQtZWj0EXFtWBFxWVwRbXVgEW1hWBVhdPQRfXlsEX1tcBF5gXQReXVsFYGJhBWBhXQthYj0EZGNeBGReXwRjZWAEY2BeBWBlPQQ3OGMEN2NkBDg7ZQQ4ZWMFO2dmBTtmZQtmZz0Ea2ppBGtpaAZ0bG0GbW5vBm9wcQZxcnMGc3RtBm1vcQZtcXMGDXVtBg1tbAZ1dm4GdW5tBnZ3bwZ2b24Gd3hwBndwbwZ4eXEGeHFwBnl6cgZ5cnEGentzBnpzcgZ7FHQGe3RzAA0SfAANfHUAdXx9AHV9dgB2fX4Adn53AHd+fwB3f3gAeH+AAHiAeQB5gIEAeYF6AHqBggB6gnsAe4IbAHsbFASGhYQEhoSDBIWIhwSFh4QFh4iJBIuKhQSLhYYEioyIBIqIhQWMjo0FjI2IC42OiQSQj4oEkIqLBI+RjASPjIoFjJGJBJOSjwSTj5AEkpSRBJKRjwWUlpUFlJWRC5WWiQSYl5IEmJKTBJeZlASXlJIFlJmJBJualwSbl5gEmpyZBJqZlwWcnp0FnJ2ZC52eiQSgn5oEoJqbBJ+hnASfnJoFnKGJBKOinwSjn6AEoqShBKKhnwWkpqUFpKWhC6WmiQSop6IEqKKjBKeppASnpKIFpKmJBKuqpwSrp6gEqqypBKqppwWsrq0FrK2pC62uiQSwr6oEsKqrBK+xrASvrKoFrLGJBIOErwSDr7AEhIexBISxrwWHs7IFh7KxC7KziQS3trUEt7W0Age4uQIHuQYCBrm6Aga6uwK7urwCu7y9Ar28vgK9vr8Cv77AAr/AGgIawMECGsEfALjCwwC4w7kAucPEALnEugC8xcYAvMa+AL7GxwC+x8AAwMfIAMDIwQvLyskLy8m6AM3MygDNyssAz87MAM/MzQvK0dALytDJBszS0QbM0coAztPSAM7SzAvR1dQL0dTQA9LW1QPS1dEA09fWANPW0gvV2dgL1djUBtba2QbW2dUA19vaANfa1gvZ3dwL2dzYA9re3QPa3dkA29/eANve2gvd4LwL3bzcAN7h4ADe4N0A3+LhAN/h3gPl5OMD5ePEAOTPugDkuuMDxebnA8Xn6ADmvOIA5uLnAM/p6gDP6uIA6evsAOns6gDP5esAz+vpAOrs6ADq6OIG7gMABu4A7QHvBQMB7wPuAPAHBQDwBe8AwrgHAMIH8Ab08/IG9PLxCfj39gn49vUI/Pv6CPz6+RoA//4aAP79aPsCASj7Afp4AgQDeAIDAXsIBwZ7CAYFdgwLCnYMCgl1EA8OdRAODXUUExJ1FBIRcBgXFnAYFhVxFRYacRUaGXgeHRx4HhwbdhkaH3YZHyB6JCMieiQiIRYlHB1WJR0mESYdHlEmHicQJx4fUCcfKBAoH8EQKMHIdikqK3YpKyx7LS4vey0vMHYxMjN2MTM0dTU2N3U1Nzh5OTo7eTk7PHc9Pj93PT9Adz5BQnc+Qj91Q0RFdUNFRnVHSEl1R0lKe05NTHtOTEt7T1BRe09RUntTVFV7U1VWdFdUU3BXVVRwV1ZVdFdTVnRYXVx0XFtadFpZWHRcWlh2Xl9gdl5gYQ==";var Pc=new WeakMap,df=20;function Nx(){let i=Uint8Array.from(atob(ff),h=>h.charCodeAt(0)),t=new DataView(i.buffer),e=2+t.getUint16(0,!0)*6,n=(i.length-e)*1.5,s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Uint8Array(n),o=[16777215,9935004,16777215,2307140,1974822,12700630,593169,14085631,15146006,14342092,9441813,3488320].map(h=>new Yt(h)),l=0;for(let h=e;h<i.length;h+=4){let f=i[h],u=f&15;for(let d=0;d<=1;d++)for(let g=0;g<3;g++){let y=d?2-g:g,m=2+(i[h+y+1]+(f>>4+y&1)*256)*6;s[l*3]=t.getInt16(m,!0)*(d?-.001:.001),s[l*3+1]=t.getInt16(m+2,!0)*.001,s[l*3+2]=t.getInt16(m+4,!0)*.001,o[u].toArray(r,l*3),a[l++]=u}}let c=new ze;return c.setAttribute("position",new De(s,3)),c.setAttribute("color",new De(r,3)),c.setAttribute("finish",new De(a,1)),c.computeVertexNormals(),c}function Ux(i,t){let e=new qi({vertexColors:!0,specular:5857386,shininess:47});return e.onBeforeCompile=n=>{t?.(n),n.uniforms.coveNight=i||{value:0},n.vertexShader=`attribute float finish; varying vec2 surface;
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
    #include <opaque_fragment>`)},e}function pf(i,t,e,n,s,r,a,o){let l=Pc.get(i);if(!l){let f=new wn(Nx(),Ux(t,e),df);f.count=0,f.castShadow=f.receiveShadow=!0,f.userData.ownsMaterial=!0,l={m:f,matrix:new Se,paint:new Yt},Pc.set(i,l),i.add(f),f.addEventListener("dispose",()=>{Pc.delete(i),f.geometry.dispose()})}let{m:c,matrix:h}=l;return c.count>=df?!1:(c.setMatrixAt(c.count,h.makeRotationY(a).setPosition(n,s,r)),c.setColorAt(c.count++,l.paint.setHex(o)),c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0,c.boundingSphere=null,!0)}var Fx=[15986918,12140595,2372673,11516865,15911497,2311768,10988976,15264235];function mf(i,t,e,n,s,r,a){for(let o=0;o<t.length;o+=4){let l=t[o],c=t[o+1],h=t[o+2],f=t[o+3],u=Math.sin(f),d=Math.cos(f),g=Math.floor(Math.abs(l*.51+h*.43)),y=(b,A,S,E,x,w,F)=>i.push([l+d*b+u*S,c+A,h-u*b+d*S,E,x,w,f,F]),m=Fx[g%8],p=g%6===1,M=s&&l*l+h*h<=156**2&&pf(s,r,a,l,c,h,f,m);if(!M){if(y(0,.59,0,1.81,.83,4.34,m),y(0,1.24,p?-.3:-.17,1.65,p?.72:.55,p?3.44:2.59,2438985),l*l+h*h>168**2)continue;y(0,p?1.65:1.55,p?-.3:-.17,1.59,.1,p?3.37:2.34,m),y(0,.2,0,1.91,.36,3.34,2238260)}if(M){if(n)for(let b of[-1,1])n(l+u*2.18+d*.53*b,c+.7,h+d*2.18-u*.53*b,2.03,!1),n(l-u*2.18+d*.53*b,c+.74,h-d*2.18-u*.53*b,1.61,!0);continue}n&&(n(l+u*2.21,c+.75,h+d*2.21,5.1,!1),n(l-u*2.21,c+.74,h-d*2.21,3.5,!0));for(let b of[-1,1])y(.54*b,.73,2.18,.48,.19,.08,16774086),y(.64*b,.73,-2.18,.33,.17,.08,13973023)}for(let o=0;o<e.length;o+=5){let l=e[o],c=e[o+1],h=e[o+2],f=e[o+3],u=e[o+4];for(let d of[-1,1]){let g=(y,m,p,M,b,A)=>i.push([l+Math.cos(f)*(u-y)*d,c+m,h-Math.sin(f)*(u-y)*d,p,M,b,f,A]);g(0,2.83,.13,5.93,.13,4740193),g(.61,5.81,1.36,.12,.15,5528415),g(1.23,5.72,.69,.19,.35,16768147),n?.(l+Math.cos(f)*(u-1.23)*d,c+5.76,h-Math.sin(f)*(u-1.23)*d,8,!1),l*l+h*h<125**2&&g(0,.37,.31,1,.31,3031109)}}}var gf={type:"change"},Lc={type:"start"},vf={type:"end"},Qo=new Ci,xf=new mn,Ox=Math.cos(70*es.DEG2RAD),nn=new V,yn=2*Math.PI,Te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ic=1e-6,$o=class extends Rr{constructor(t,e=null){super(t,e),this.state=Te.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:kn.ROTATE,TWO:kn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new xn,this._lastTargetPosition=new V,this._quat=new xn().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fs,this._sphericalDelta=new Fs,this._scale=1,this._panOffset=new V,this._rotateStart=new Qt,this._rotateEnd=new Qt,this._rotateDelta=new Qt,this._panStart=new Qt,this._panEnd=new Qt,this._panDelta=new Qt,this._dollyStart=new Qt,this._dollyEnd=new Qt,this._dollyDelta=new Qt,this._dollyDirection=new V,this._mouse=new Qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zx.bind(this),this._onPointerDown=Bx.bind(this),this._onPointerUp=kx.bind(this),this._onContextMenu=qx.bind(this),this._onMouseWheel=Hx.bind(this),this._onKeyDown=Wx.bind(this),this._onTouchStart=Xx.bind(this),this._onTouchMove=Yx.bind(this),this._onMouseDown=Vx.bind(this),this._onMouseMove=Gx.bind(this),this._interceptControlDown=Zx.bind(this),this._interceptControlUp=Jx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Te.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gf),this.update(),this.state=Te.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;nn.copy(e).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===Te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=yn:n>Math.PI&&(n-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),e.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=nn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Qo.origin.copy(this.object.position),Qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qo.direction))<Ox?this.object.lookAt(this.target):(xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qo.intersectPlane(xf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ic||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ic||this._lastTargetPosition.distanceToSquared(this.target)>Ic?(this.dispatchEvent(gf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){nn.setFromMatrixColumn(e,0),nn.multiplyScalar(-t),this._panOffset.add(nn)}_panUp(t,e){this.screenSpacePanning===!0?nn.setFromMatrixColumn(e,1):(nn.setFromMatrixColumn(e,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(t),this._panOffset.add(nn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Bx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function kx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vf),this.state=Te.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Vx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Te.DOLLY;break;case Ni.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}break;case Ni.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(Lc)}function Gx(i){switch(this.state){case Te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Hx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Te.NONE||(i.preventDefault(),this.dispatchEvent(Lc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vf))}function Wx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Xx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case kn.ROTATE:if(this.enableRotate===!1){this.state=Te.NONE;break}this._handleTouchStartRotate(i),this.state=Te.TOUCH_ROTATE;break;case kn.PAN:if(this.enablePan===!1){this.state=Te.NONE;break}this._handleTouchStartPan(i),this.state=Te.TOUCH_PAN;break;default:this.state=Te.NONE}break;case 2:switch(this.touches.TWO){case kn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Te.TOUCH_DOLLY_PAN;break;case kn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Te.TOUCH_DOLLY_ROTATE;break;default:this.state=Te.NONE}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(Lc)}function Yx(i){switch(this._trackPointer(i),this.state){case Te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Te.NONE}}function qx(i){this.enabled!==!1&&i.preventDefault()}function Zx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _f=["fa4618","fffae9","253c50","ffb957","76736b","cbcac2","276e66","784b32","c39765","b13723","53819b","d6ad56","e2d5b9","518e88","486473","3b4148","387887","a8684d","e2edf0","c74748"];function yf(i,t,e,n,s,r=420){let{signal:a}=s,o=[...e],l=Object.create(null),c=Promise.all(i.map(async u=>{l[u.model]="loading";try{if(await t(u,a)){o.push(u),l[u.model]="drawn";return}}catch{}l[u.model]=a.aborted?"cancelled":"failed"})),h;function f(){return new Promise(u=>{let d=setTimeout(()=>s.abort(),r);function g(){clearTimeout(d),a.removeEventListener("abort",g),u(o.map(y=>[...n(y),y.radius,y.model]))}a.aborted?g():(a.addEventListener("abort",g,{once:!0}),c.then(()=>{a.aborted||g()}))})}return{status:l,mask:()=>h??(h=f())}}var Dc;function Kx(i){Dc??(Dc=Uint32Array.from({length:256},(e,n)=>{for(let s=0;s<8;s++)n=n&1?n>>>1^3988292384:n>>>1;return n}));let t=4294967295;for(let e=0;e<i.length;e++)t=t>>>8^Dc[(t^i[e])&255];return~t>>>0}function Mf(i,t){if(i.length<18||i.length>1048576)throw Error("model");let e=new DataView(i.buffer,i.byteOffset+i.length-8,8),n=e.getUint32(4,!0);if(n<33||n>2097152)throw Error("model");let s=Jo(i,{out:new Uint8Array(n)});if(Kx(s)!==e.getUint32(0,!0))throw Error("model");let r=new DataView(s.buffer,s.byteOffset,s.byteLength),a=r.getUint32(0,!0),o=r.getUint32(4,!0);if(s.length!==n||a<3||a>65535||!o||o>1e5||8+a*6+o*7!==n)throw Error("model");for(let l=8+a*6;l<n;l+=7)if(r.getUint8(l+6)>=t||r.getUint16(l,!0)>=a||r.getUint16(l+2,!0)>=a||r.getUint16(l+4,!0)>=a)throw Error("model");return{nv:a,nt:o,d:r}}var Ys={tokyo:["\u4E1C\u4EAC",35.65858,139.74543,"Tokyo Tower","\u4E1C\u4EAC\u5854","tower",333,55],sky:["\u4E1C\u4EAC",35.7101,139.8107,"Tokyo Skytree","\u4E1C\u4EAC\u6674\u7A7A\u5854","sky",634,36],osaka:["\u5927\u962A",34.6873,135.5262,"Osaka Castle","\u5927\u962A\u57CE","osaka",58,30],kyoto:["\u4EAC\u90FD",34.97988,135.74872,"T\u014D-ji Pagoda","\u4E1C\u5BFA\u4E94\u91CD\u5854","kyoto",48,13],nara:["\u5948\u826F",34.68257,135.83248,"K\u014Dfuku-ji","\u5174\u798F\u5BFA","nara",51,13],kanazawa:["\u91D1\u6CFD",36.56545,136.65977,"Kanazawa Castle","\u91D1\u6CFD\u57CE","kanazawa",29.05,0],fujikawaguchiko:["\u5BCC\u58EB\u6CB3\u53E3\u6E56",35.4982,138.7687,"Kawaguchiko Station","\u6CB3\u53E3\u6E56\u7AD9"],fukuoka:["\u798F\u5188",33.5902,130.4207,"Hakata Station","\u535A\u591A\u7AD9"],sapporo:["\u672D\u5E4C",43.061115,141.356449,"Sapporo TV Tower","\u672D\u5E4C\u7535\u89C6\u5854","sapporotower",144,18],sendai:["\u4ED9\u53F0",38.2601,140.8822,"Sendai Station","\u4ED9\u53F0\u7AD9"],hakodate:["\u51FD\u9986",41.7736,140.7263,"Hakodate Station","\u51FD\u9986\u7AD9","hakodate",19,12],nagoya:["\u540D\u53E4\u5C4B",35.1709,136.8815,"Nagoya Station","\u540D\u53E4\u5C4B\u7AD9","nagoya",245,27],hiroshima:["\u5E7F\u5C9B",34.3955,132.4536,"Peace Memorial Park","\u548C\u5E73\u7EAA\u5FF5\u516C\u56ED","hiroshima",25,13],kagoshima:["\u9E7F\u513F\u5C9B",31.584,130.541,"Kagoshima-Ch\u016B\u014D","\u9E7F\u513F\u5C9B\u4E2D\u592E\u7AD9","kagoshima",91,20],naha:["\u90A3\u9738",26.21381,127.6806,"Kokusai Dori","\u56FD\u9645\u901A","naha",2.55,0],ishigaki:["\u77F3\u57A3",24.3373,124.1557,"Ishigaki Port","\u77F3\u57A3\u6E2F","ishigaki",9,17],paris:["\u5DF4\u9ECE",48.85826,2.29449,"Eiffel Tower","\u57C3\u83F2\u5C14\u94C1\u5854","paris",330,61],toronto:["\u591A\u4F26\u591A",43.64257,-79.3871,"CN Tower","\u52A0\u62FF\u5927\u56FD\u5BB6\u7535\u89C6\u5854","toronto",553,29],sensoji:["\u4E1C\u4EAC",35.71477,139.79667,"Sens\u014D-ji","\u6D45\u8349\u5BFA","sensoji",30,32],shibuya:["\u4E1C\u4EAC",35.6585,139.7022,"Shibuya Sky","\u6DA9\u8C37\u5929\u7A7A","shibuya",230,49],station:["\u4E1C\u4EAC",35.68105,139.76663,"Tokyo Station","\u4E1C\u4EAC\u7AD9","station",35,29],empire:["\u7EBD\u7EA6",40.74844,-73.98566,"Empire State Building","\u5E1D\u56FD\u5927\u53A6","empire",443.2,38]};function Sf(i){let t=String(i||document.documentElement.lang||"en").replaceAll("_","-").toLowerCase();if(/^zh-(hant|tw|hk|mo)(-|$)/.test(t))return"zh-Hant";let e=t.split("-")[0];return["zh","ja","ko","fr","es","de","pt"].includes(e)?e:"en"}function bf(i,t){let e=["zh-Hant","ja","ko","fr","es","de","pt"].indexOf(i);return(n,s)=>i==="zh"?s:t[n]?.[e]??n}var qs=i=>document.querySelector(i),Yn=new URLSearchParams(location.search),rs=Yn.get("city"),Qx=Ys[rs]||Ys.tokyo,Nn=Sf(Yn.get("lang")),tl=Nn.startsWith("zh"),on=bf(Nn,zc),pn=Yn.has("pr")||navigator.connection?.saveData||navigator.deviceMemory<=4,ri=(...i)=>new V(...i),Ge=i=>new Yt(i),Dn=es.clamp,Xr=Math.PI,ss=Xr/180,Ne=(i,t={})=>{parent!==self&&parent.postMessage({...t,t:i,tk:1},location.origin)},as=Object.entries(Ys).map(([i,t])=>({id:i,name:$r(i,t,Nn),lat:t[1],lon:t[2],model:t[5],height:t[6],radius:t[7],type:on("Landmark","\u5730\u6807")})),$x=as.map(hf).map(Fc),tv=as.filter(i=>Ys[i.id][0]===Qx[0]).map(i=>[i.id,i.name,i.lon,i.lat]),ev=Oe;document.documentElement.lang=Nn==="zh"?"zh-CN":Nn;document.title=on("City view","\u57CE\u5E02\u666F\u89C2")+" \xB7 My Journey";var Re;try{Re=new Yo({antialias:!pn,alpha:!1,powerPreference:"low-power"})}catch{Ne("error"),qs("#hint").textContent=parent!==self&&Yn.has("tour")?"":on("This device cannot open 3D.","\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u663E\u793A 3D\u3002")}Re&&nv();function nv(){let i=nf(qs("footer"),qs("footer span"),Nn,document.body),t=!1,e=0;function n(T=!1){t||i.show(!1,T)}let s=new pr,r=new gn(43,1,1,5500),a=new Zi,o=new Tr,l=new Bn;Re.shadowMap.enabled=!pn,Re.shadowMap.type=Ji,Re.shadowMap.autoUpdate=!1;let c=document.createElement("div");c.style.cssText="position:fixed;inset:0",document.body.prepend(c),c.append(Re.domElement,qs("#pins")),Re.domElement.tabIndex=0,Re.domElement.setAttribute("aria-label",on("Drag to orbit. Pinch or scroll to zoom.","\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E\u3002"));let h=new $o(r,c);c.addEventListener("pointerdown",T=>{c.hasPointerCapture(T.pointerId)&&T.target.setPointerCapture(T.pointerId)}),h.maxTargetRadius=pn?525:735,h.minDistance=55,h.maxDistance=1870,h.minPolarAngle=.08,h.maxPolarAngle=1.33,h.enableDamping=!1,h.screenSpacePanning=!1,h.touches.ONE=kn.ROTATE,h.touches.TWO=kn.DOLLY_PAN;let f=qs("#hint"),u=qs("#pins"),d=Ge("#f5dcbb"),g=Ge("#619ac1");s.background=d,s.fog=new dr(d,67e-5);let y=new Uint8Array(16384),m=38401;for(let T=0;T<y.length;T++)m=Math.imul(1664525,m)+1013904223>>>0,y[T]=m>>>24;let p=new xi(y,128,128,Fi);p.wrapS=p.wrapT=Es,p.magFilter=Qe,p.minFilter=En,p.generateMipmaps=!0,p.needsUpdate=!0;let M=new Ye(new br(4500,32,16),new $e({side:Je,depthWrite:!1,uniforms:{grain:{value:p},air:{value:s.fog.color},top:{value:g},base:{value:d},sunPos:{value:ri()},shine:{value:1},dusk:{value:0}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;}",fragmentShader:`varying vec3 dir;uniform vec3 top,base,sunPos,air;uniform float shine,dusk;uniform sampler2D grain;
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
   }`}));M.renderOrder=12,s.add(o,a,a.target,l,M),a.castShadow=!0,a.shadow.mapSize.setScalar(innerWidth<650?1024:2048);function b(T){Object.assign(a.shadow.camera,{left:-T,right:T,bottom:-T,top:T,near:12,far:2150}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=T/(innerWidth<650?1160:2050),a.shadow.bias=-16e-5,a.shadow.radius=1.33}b(365);let A=new xi(new Uint8Array(320*320*(pn?1:2)),320,320,pn?Fi:ni);A.magFilter=Qe,A.minFilter=En,A.generateMipmaps=!0,A.needsUpdate=!0;let S=new xi(new Uint8Array(320*320),320,320,Fi);S.magFilter=Qe,S.minFilter=En,S.generateMipmaps=!0,S.needsUpdate=!0;let E=T=>{T.uniforms.elevations={value:S},T.uniforms.groundMask={value:A},T.fragmentShader=`uniform sampler2D groundMask,elevations;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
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
   #include <opaque_fragment>`)},x=new Ye(new ti(16e3,16e3),new un({color:10000531}));x.rotation.x=-Xr/2,x.position.y=-.2,x.receiveShadow=!0,s.add(x);let w={value:0},F={value:0},I=new un({vertexColors:!0,side:Xe,flatShading:!0}),D=pn?null:sf(s,F);I.shadowSide=Je,I.onBeforeCompile=T=>{U(T),E(T),T.uniforms.dark=F,T.uniforms.sunset=w,T.uniforms.grain={value:p},T.vertexShader=`varying vec2 pane;varying vec3 wp;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pane=uv;wp=position;`),T.fragmentShader=`varying vec2 pane;varying vec3 wp;uniform float dark,sunset;uniform sampler2D grain;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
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
    // Open the shadows towards the sky and soften the repeated window grid.
    float lift=smoothstep(.0,27.,wp.y);
    outgoingLight*=.66+.34*lift;
    outgoingLight+=mix(vec3(.040,.058,.082),vec3(.12,.096,.058),sunlit)*(1.-dark)*(.58+.42*lift);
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
    outgoingLight*=.91+.16*tex-.23*gutter;
    outgoingLight+=edge*vec3(.108,.108,.096)*(1.-smoothstep(.08,.35,delta.y))*(1.-dark*.86);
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
    // Follow the mapped centreline. Recess the kerb rather than
    // drawing several bright parallel lines across each junction.
    float side=abs(pane.y+8.);
    float grit=texture2D(grain,wp.xz*.043).r;
    float gutter=smoothstep(.78,.99,side);
    // A worn edge and softer centre, respecting the road's actual width.
    float tread=1.-smoothstep(.025,.17+delta.y,abs(side-.48));
    outgoingLight*=1.-.115*tread*(1.-smoothstep(.07,.28,delta.y));
    outgoingLight=(outgoingLight*vec3(1.04,1.14,1.19)+vec3(.052,.064,.075)*(1.-dark))*(.95+.1*grit-.25*gutter);
    float lineLOD=1.-smoothstep(.09,.43,delta.y);
    float dash=1.-smoothstep(.24,.33,abs(fract(pane.x*.125)-.5));
    float stripe=1.-smoothstep(.019,.045+delta.y*.36,side);
    outgoingLight+=vec3(.44,.36,.21)*lineLOD*dash*stripe*(1.-dark*.83);
    float glow=1.-smoothstep(.07,.55,length(vec2((fract(pane.x/32.)-.5)*2.,(side-.82)*.7)));
    outgoingLight+=dark*(vec3(.06,.032,.014)+vec3(.34,.16,.047)*glow);
   }else if(pane.y< -4.5){
    // The worker projects pane.x along a roof edge for detailed blocks.
    // Avoid a city-wide grid across unrelated roofs and unadorned landmarks.
    float tint=texture2D(grain,wp.xz*.002).r;
    float dust=texture2D(grain,wp.xz*.013).r;
    float roofLOD=1.-smoothstep(.19,.58,delta.x);
    float joint=fract(pane.x*.68)-.5;
    float seam=1.-smoothstep(.008,.053+delta.x*.14,abs(joint));
    float warm=smoothstep(.01,.28,reflectedLight.directDiffuse.g);
    outgoingLight*=.85+.23*tint+.075*dust-.18*seam*roofLOD;
    outgoingLight+=mix(vec3(.024,.036,.054),vec3(.10,.085,.058),warm)*(1.-dark);
   }else if(pane.y< -3.5){
    vec2 paving=wp.xz*vec2(.88,1.36);
    paving.x+=.5*mod(floor(paving.y),2.);
    vec2 joints=.5-abs(fract(paving)-.5);
    float seam=1.-smoothstep(.02,.06,min(joints.x,joints.y));
    float tile=textureLod(grain,(floor(paving)+.5)/128.,0.).r;
    outgoingLight*=.77+.17*texture2D(grain,wp.xz*.009).r+.20*texture2D(grain,wp.xz*.076).r;
    outgoingLight*=1.-(.21*seam+.17*(.5-tile))*(1.-smoothstep(.21,1.16,length(fwidth(wp.xz))));
   }else if(pane.y< -2.5){
    // Mapped water only. Two wind scales, anchored to the ground. A sparse
    // reflection of the height field, without a second scene or frame buffer.
    vec2 p=wp.xz;
    vec2 swell=mat2(.84,.54,-.54,.84)*p;
    float basin=texture2D(grain,p*.00049).r;
    float roll=texture2D(grain,swell*vec2(.0024,.010)+basin*.019).r-.5;
    float chop=texture2D(grain,p*vec2(.0048,.022)+roll*.005).r-.5;
    float slope=.66*roll+.34*chop;
    vec3 eye=normalize(cameraPosition-wp);
    float face=1.-clamp(eye.y,0.,1.);
    vec2 ray=-eye.xz+vec2(slope*.26,chop*.14);
    float range=max(abs(p.x),abs(p.y));
    float mass=0.,bank=0.;
    if(range<286.){
     vec2 uv=p/640.+.5;
     float a=textureLod(elevations,uv+ray*(11./640.),.56).r*510.-eye.y*11.;
     float b=textureLod(elevations,uv+ray*(26./640.),.88).r*510.-eye.y*26.;
     float c=textureLod(elevations,uv+ray*(57./640.),1.55).r*510.-eye.y*57.;
     mass=max(smoothstep(-2.,2.,a),max(.89*smoothstep(-3.,4.,b),.76*smoothstep(-5.,7.,c)));
     mass*=1.-smoothstep(243.,286.,range);
     bank=textureLod(groundMask,p/480.+.5,.6).g*(1.-smoothstep(181.,232.,range));
    }
    float gleam=smoothstep(.14,.42,slope);
    float sky=clamp(.13+face*face*.73+.26*basin+slope*.36,0.,1.);
    vec3 veil=mix(vec3(.21,.43,.59),vec3(.73,.34,.16),sunset);
    vec3 water=mix(vec3(.005,.069,.077),veil,sky);
    water=mix(water,vec3(.014,.061,.072),mass*.87);
    water*=.58+.42*smoothstep(.01,.22,reflectedLight.directDiffuse.g);
    water+=vec3(.34,.45,.46)*gleam*(.67-.46*mass);
    vec3 moon=mix(vec3(.003,.012,.022),vec3(.029,.081,.15),sky)*(1.-.61*mass);
    moon+=vec3(.058,.094,.14)*gleam+vec3(.22,.105,.036)*mass*gleam;
    outgoingLight=mix(water,moon,dark)*(1.-.47*bank)+outgoingLight*.11;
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
   #include <opaque_fragment>`)};let H={value:0},J=new un({vertexColors:!0,side:Xe}),R={value:0};J.shadowSide=Je,J.onBeforeCompile=T=>{U(T),T.uniforms.gold=H,T.uniforms.dark=F,T.uniforms.grain={value:p},T.uniforms.sunset=w,T.uniforms.bouncedLight=R,T.vertexShader=`attribute vec4 lamp;varying vec4 lampLight;varying vec3 structure;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
structure=position;lampLight=lamp;`),T.fragmentShader=`varying vec4 lampLight;varying vec3 structure;uniform float dark,gold,sunset,bouncedLight;uniform sampler2D grain;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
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
 #include <opaque_fragment>`)};let O={value:0},U=T=>{T.uniforms.eyeRange=O,T.fragmentShader=`uniform float eyeRange;
`+T.fragmentShader.replace("#include <fog_fragment>",`
   float depth=max(0.,vFogDepth-.86*eyeRange);
   // Clear the middle distance, preserving a soft falloff where the lower
   // detail vector tiles give way to the horizon. No radial ground mask.
   float optical=depth*fogDensity;
   float path=optical*(.39+.67*smoothstep(.76,1.92,optical));
   float air=1.-exp(-path*path);
   vec3 aerosol=fogColor*mix(vec3(.611,.762,.869),vec3(1.),smoothstep(.8,3.42,optical));
   gl_FragColor.rgb=mix(gl_FragColor.rgb,aerosol,air);`)},B=x.material;B.onBeforeCompile=T=>{T.vertexShader=`varying vec3 wp;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wp=(modelMatrix*vec4(position,1.)).xyz;`),T.fragmentShader=`varying vec3 wp;
`+T.fragmentShader,U(T),E(T),T.uniforms.grain={value:p},T.fragmentShader=`uniform sampler2D grain;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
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
   outgoingLight*=.74+.12*dust+.11*grit+.22*broad;
   outgoingLight*=1.+level*(.075*(tone-.5)-.13*joint);
   outgoingLight*=mix(vec3(.84,.89,.96),vec3(1.06,1.02,.98),smoothstep(.26,.69,dust));
   #include <opaque_fragment>`)};let q=new un,z=new Pi,Z=new We,Q=ku(l,pn,U),j=Ju(l,pn,F,U,p);q.onBeforeCompile=T=>{U(T),T.uniforms.dark=F,T.fragmentShader=`uniform float dark;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
   if(diffuseColor.r>.85&&diffuseColor.b<.62&&diffuseColor.g>.6)outgoingLight+=dark*vec3(1.1,.74,.32);
   #include <opaque_fragment>`)};function ut(T,et){if(!et.length)return;let nt=new wn(T,q,et.length);et.forEach(([xt,X,$,Ut,Me,Gt,Zt,Pt],ae)=>{Z.position.set(xt,X,$),Z.scale.set(Ut,Me,Gt),Z.rotation.y=Zt,Z.updateMatrix(),nt.setMatrixAt(ae,Z.matrix),nt.setColorAt(ae,Ge(Pt))}),nt.castShadow=!0,nt.receiveShadow=!0,l.add(nt)}function k(T,et,nt,xt,X){let $=new ze;$.setAttribute("position",new De(T,3)),$.setAttribute("color",new De(et,3,!0)),nt&&$.setAttribute("uv",new De(nt,2)),xt&&$.setIndex(new De(xt,1)),$.computeVertexNormals();let Ut=new Ye($,X);return Ut.castShadow=!0,Ut.receiveShadow=!0,l.add(Ut),Ut}let ot=0,pt=!1,Lt=!1,ct,Vt,he=.47,zt=!0,de=!1,mt,It=[],kt,lt,Dt={left:0,right:0,top:0,bottom:0},Bt,Fe,me=!1,ee=!1,_e=!1,Ke=0,N=!1,Pe,be=0,Ee=[],At=[],ke=Yn.has("tour"),Ht,Jt,C,_=T=>T.id==="poi"&&T.id===mt&&Ht&&T.lat===Ht.lat&&T.lon===Ht.lon,G=!1,ft,at,ht=0,vt=0,it=[],st=0,_t=!1,P=!1,rt,tt=0,Mt=0,dt=T=>[(T.lon-ct.lon)*Vt,(ct.lat-T.lat)*111319.49],yt=(T,et)=>({lat:ct.lat-et/111319.49,lon:ct.lon+T/Vt});function wt(T=!1){P||(P=T),!ot&&!pt&&!Lt&&!document.hidden&&(ot=requestAnimationFrame(Tt))}function ne(){if(ai){let T=innerWidth<=700;f.style.left=T?"calc(50% - 25px)":"",f.style.maxWidth=T?"min(75vw, calc(100vw - 84px))":""}if(Yn.has("tour")&&innerHeight<=450&&innerWidth>innerHeight){f.style.setProperty("top","50%","important"),f.style.transform="translate(-50%,0)";return}f.style.removeProperty("transform"),Dt.left>80&&innerWidth>700?f.style.setProperty("top","max(14px,env(safe-area-inset-top))","important"):f.style.pointerEvents==="none"?f.style.top="var(--edge,25%)":f.style.removeProperty("top")}function gt(){let T=Math.max(200,innerWidth-Dt.left-Dt.right),et=Math.max(180,innerHeight-Dt.top-Dt.bottom);return Math.min(840,Math.max(174,153*innerHeight/T,112*innerHeight/et))}function Xt(){let T=document.documentElement.clientWidth,et=document.documentElement.clientHeight;if(!T||!et)return;let nt=Math.min(devicePixelRatio,pn?1.1:1.65,Math.sqrt(19e5/(T*et)));Re.getPixelRatio()!==nt&&Re.setPixelRatio(nt),(Re.domElement.width!==Math.floor(T*nt)||Re.domElement.height!==Math.floor(et*nt))&&Re.setSize(T,et),r.aspect=T/et,St();let xt=li(lt?.model);if(!G&&(xt||lt?.model===Xs.model||lt?.model===dn.id||lt?.height>120&&Yn.has("tour"))){let $=Math.max(.49,(et-Dt.top-Dt.bottom)/et),Ut=xt?Qr(xt,T,et,Dt,r.fov,!!Pe):lt.model===dn.id?Cc(T,et,Dt,r.fov):lt.model===Xs.model?gt():Dn(lt.height*1.91/$,218,1830);Nt(Ut),r.position.sub(h.target).setLength(Ut).add(h.target),h.update()}Pe&&Js(),r.setViewOffset(T,et,(Dt.right-Dt.left)*.5,(Dt.bottom-Dt.top)*.5,T,et);let X=document.body.style;X.setProperty("--edge",Math.max(et*.21,Dt.top+58)+"px"),X.setProperty("--notice",Dt.top+34+"px"),(f.firstElementChild||f.style.pointerEvents==="none")&&ne(),wt(!0)}function ie(T){let et=T.hour??16,nt=T.solarAltitude??T.alt??.45,xt=Dn((T.night??0)*1.4-.08,0,1),X=Dn(1-Math.abs(nt)*2.35,0,1),$=(et-12)*.26+.67;F.value=Dn(Math.max(xt,T.lamps*.72||0),0,1),L=xt>.45?2:X>.4?1:0,v?.view.setTime(L),g.copy(Ge(2125493)).lerp(Ge(4479381),X).lerp(Ge(530478),xt),d.copy(Ge(13492459)).lerp(Ge(16758130),X).lerp(Ge(14708037),Math.sin(Xr*xt)*X).lerp(Ge(2704488),xt**2),et>15.5&&et<18.75&&nt<.19&&xt<.95&&(d.lerp(Ge(15833448),.72),g.lerp(Ge(4417440),.8)),s.fog.color.copy(Ge(12048108)).lerp(Ge(11973315),X).lerp(Ge(926012),xt),M.material.uniforms.shine.value=1-xt,o.color.copy(Ge(12377343)).lerp(Ge(9283795),xt),o.groundColor.copy(Ge(14796452)).lerp(Ge(5919083),xt),o.intensity=1.52-xt*.72,a.color.copy(Ge(16772556)).lerp(Ge(16756333),X).lerp(Ge(9943807),xt),w.value=X*(1-xt),o.color.lerp(Ge(8622019),w.value*.5);let Ut=Dn(nt*1.06,.015,1.54);a.position.set(-Math.sin($),Math.min(4.25,Math.max(.26,Math.tan(Ut))),Math.cos($)).normalize().multiplyScalar(1100),M.material.uniforms.sunPos.value.set(-Math.sin($),Math.min(4.25,Math.tan(Ut)),Math.cos($)),M.material.uniforms.dusk.value=X,a.intensity=(3.68+1.05*X)*(1-xt)+.47*xt,Re.shadowMap.needsUpdate=!0,wt()}function Tt(){if(ot=0,!ct||pt||Lt||document.hidden||!r.view||v?.shown)return;O.value=r.position.distanceTo(h.target),D?.draw(Re.domElement.height);for(let $ of Ee)$.visible=F.value>.02&&!Pe;Q.update(O.value),j.update(r,O.value),M.position.copy(r.position),Re.render(s,r);let T=O.value,et=2*T*Math.tan(r.fov*ss/2)/innerHeight;if(P&&(P=!1,!ke)){let $=[1,2,5,10,20,50,100,200,500,1e3].filter(Ut=>Ut<=et*88).pop()||1;Ne("view",{...yt(h.target.x,h.target.z),name:lt?.name||"",span:et*innerWidth/1e3,scale:$+" m",scalePx:$/et,az:h.getAzimuthalAngle()})}let nt=[];if(kt)nt.push({...kt,name:"\u25CF",active:!0});else{lt?.name&&(!lt.height||lt.kind==="trip"||lt.address)&&nt.push({...lt,active:!0});for(let $ of It)if($.id!==lt?.id){let Ut={...$,name:$.n,kind:"trip",active:$.id===mt};_($)?nt.unshift(Ut):nt.push(Ut)}zt&&(de||T<145)&&nt.push(...it)}let xt=[],X=new Set;for(let $ of nt){if(xt.length>=(lt?.height?3:5))break;let[Ut,Me]=dt($);if(Math.hypot(Ut,Me)>1e3)continue;let Gt=ri(Ut,kt?0:_($)?Ht.y:$.address?$.top||10:$.height?Math.min(84,$.height*.34):12,Me).project(r),Zt=(1+Gt.x)*r.view.fullWidth/2,Pt=(1-Gt.y)*r.view.fullHeight/2,ae=Math.min(174,46+$.name.length*(tl||Nn==="ja"||Nn==="ko"?12:7));if(Gt.z>1||Gt.z<0||!kt&&Zt-ae/2<70&&Pt<Dt.top+100||!kt&&At.some(([qt,Wt,ue,Ze])=>Zt+ae/2+9>qt&&Zt-ae/2-9<ue&&Pt+7>Wt&&Pt-($.address?52:39)<Ze)||!G&&!$.active&&li(lt?.model)&&Math.abs(Zt-(innerWidth+Dt.left-Dt.right)*.5)<ae/2+innerWidth*.33&&Math.abs(Pt-(innerHeight+Dt.top-Dt.bottom)*.5)<innerHeight*.29||!kt&&(Zt<Dt.left+7+ae/2||Zt>r.view.fullWidth-(ai?Math.max(64,Dt.right):Dt.right)-7-ae/2||Pt<Dt.top+(_($)?44:57)||Pt>r.view.fullHeight-Dt.bottom-34||xt.some(([qt,Wt,ue])=>Math.abs(qt-Zt)<(ue+ae)/2+10&&Math.abs(Wt-Pt)<46))||lt?.height&&!$.active&&(Math.abs(Zt-(innerWidth+Dt.left-Dt.right)*.5)<ae/2+64||Pt>innerHeight*.69))continue;xt.push([Zt,Pt,ae]);let pe=$.kind+":"+$.lat+":"+$.lon;if(X.has(pe))continue;X.add(pe);let oe=[...u.children].find(qt=>qt.dataset.key===pe);oe||(oe=document.createElement("button"),oe.dataset.key=pe,u.append(oe));let sn=kt?"target":$.address?"active building-pin":$.active?"active":"";oe.className!==sn&&(oe.className=sn),oe.textContent!==$.name&&(oe.textContent=$.name),oe.style.left=Math.round(Zt)+"px",oe.style.top=Math.round(Pt)+"px",oe.style.setProperty("--dot",$.bg||"#157866"),oe._placeId=$.id??$.name,oe.onclick=()=>{Ne("mapInteraction"),kt||Ne("pick",{...$,type:$.type||on("Place","\u5730\u70B9")})}}for(let $ of[...u.children])X.has($.dataset.key)||$.remove()}function Ae(){Pe&&(Pe(),Pe=null,be=0,Re.shadowMap.needsUpdate=!0)}function qe(){Oi=null,Ht=null,Jt=C=void 0,Le(),Rt(),Ae(),j.reset(),Q.reset(),N=!1,Ke=0,h.minDistance=55,Bt?.abort(),Fe=null,me=!1,e=0,ee=!1,_e=!1,rt=[],ft?.abort(),at?.terminate(),at=null,ht++,clearTimeout(tt),clearTimeout(Mt);for(let T of[...l.children])l.remove(T),T.isInstancedMesh?T.dispose():T.geometry.dispose(),T.userData.ownsMaterial&&T.material.dispose();S.image.data.fill(0),S.needsUpdate=!0,A.image.data.fill(0),A.needsUpdate=!0,D?.clear(),Ee.length=0,u.replaceChildren(),it=[],st=0,_t=!1,vt=0}async function Rn(T,et,nt="default",xt="auto"){let X=await fetch(T,{credentials:"omit",referrerPolicy:"origin",signal:et,redirect:"error",cache:nt,priority:xt});if(!X.ok)throw Error("network");return X}async function Yr(T,et,nt){let xt=new Uint8Array(await(await Rn(ev[T.model],nt)).arrayBuffer());if(et!==ht||nt.aborted)return!1;let X=_f.map(qt=>Ge("#"+qt).toArray().map(Wt=>Math.round(Wt*255))),{d:$,nv:Ut,nt:Me}=Mf(xt,X.length),Gt=new Float32Array(Me*9),Zt=new Uint8Array(Me*9),Pt=new Uint8Array(Me);for(let qt=0;qt<Me;qt++){let Wt=8+Ut*6+qt*7;Pt[qt]=$.getUint8(Wt+6);for(let ue=0;ue<3;ue++){let Ze=$.getUint16(Wt+ue*2,!0)*6+8;for(let re=0;re<3;re++)Gt[qt*9+ue*3+re]=$.getInt16(Ze+2*re,!0)/40;Zt.set(X[$.getUint8(Wt+6)],qt*9+ue*3)}}let[ae,pe]=dt(T),oe=k(Gt,Zt,null,null,J);oe.geometry.setAttribute("lamp",new De(af(T.model,Gt,Pt),4,!0));let sn=of(T.model,F);return sn&&(sn.position.set(ae,.3,pe),l.add(sn),Ee.push(sn)),oe.userData.feature=T.pin||T,oe.position.set(ae,0,pe),oe.rotation.y=li(T.model)?.yaw??(T.model==="station"?-.37:T.model==="empire"?-.506:T.model==="sapporotower"?.17:T.model===dn.id?dn.yaw:.26),D?.tower(T.model,ae,pe,oe.rotation.y),_t=!0,Re.shadowMap.needsUpdate=!0,wt(),lt?.model===T.model&&(_e=!0,me&&Bi()),!0}let Oi,qr,os=new WeakMap;function Zr(T,et){if(os.has(T))return os.get(T);let nt=T.geometry,xt=nt.attributes.position.array,X=nt.index.array,$=ri(),Ut=ri(),Me=ri(),Gt=ri(),Zt=-1/0;for(let Pt=0;Pt<X.length;Pt+=3){let ae=X[Pt]*3,pe=X[Pt+1]*3,oe=X[Pt+2]*3;xt[ae]>0&&xt[pe]>0&&xt[oe]>0||xt[ae]<0&&xt[pe]<0&&xt[oe]<0||xt[ae+2]>0&&xt[pe+2]>0&&xt[oe+2]>0||xt[ae+2]<0&&xt[pe+2]<0&&xt[oe+2]<0||et.intersectTriangle($.fromArray(xt,ae),Ut.fromArray(xt,pe),Me.fromArray(xt,oe),!1,Gt)&&Gt.y>=-1&&(Zt=Math.max(Zt,Gt.y))}return os.set(T,Zt),Zt}function qn(){if(!ct||!lt||(lt.model&&!_e&&ee&&(delete lt.model,delete lt.height,delete lt.radius,lt.address=!0),!lt.address))return;let T=new Us(ri(0,1450,0),ri(0,-1,0),0,1451),et=-1/0,nt;for(let Wt of l.children){if(Wt.isInstancedMesh)continue;let ue=Wt.material===I&&Wt.geometry.index?Zr(Wt,T.ray):T.intersectObject(Wt,!1)[0]?.point.y;ue>et&&(et=ue,nt=Wt)}let xt=Dn(nt?et:0,0,980),X=xt;if(xt>170&&nt.material===I){let Wt=nt;if(Oi!==Wt.id){let ue=Wt.geometry.attributes.position.array,Ze=Math.min(18,xt*.035)**2;for(let re=1;re<ue.length;re+=3){let ln=ue[re];ln>X&&ln<xt*1.35&&ue[re-1]**2+ue[re+1]**2<Ze&&(X=ln)}Oi=Wt.id,qr=X}else X=Math.max(X,qr)}if(X>3&&(h.minDistance=55),lt.top=X+Math.max(3,X*.012),G||lt.height||lt.framed)return;lt.framed=!0,s.fog.density=pn?.00104:88e-5;let $=lt.vicinity&&X<30,Ut=S.image.data,Me=0;if(X<95&&r.aspect<.95)for(let Wt=-24;Wt<=24;Wt+=3)for(let ue=-24;ue<=24;ue+=3)Wt*Wt+ue*ue<=576&&Ut[(160+ue)*320+160+Wt]*2>Math.max(53,X+20)&&Me++;let Gt=l.children.filter(Wt=>Wt.userData.feature?.height>125&&Math.hypot(Wt.position.x,Wt.position.z)<105),Zt=Gt.length?Dn(212/r.aspect,335,475):Me>=7?Math.min(355,142/r.aspect):0,Pt=Math.max($?Math.min(414,Math.max(300,158/r.aspect)):224,2.15*X,Zt),ae=Gt.length?.86:X>120?.51:X>48?.56:$?.515:.55,pe=1/0,oe=he,sn=ae;for(let Wt=0;Wt<12;Wt++){let ue=he+Wt*Xr/6,Ze=Math.sin(ue),re=Math.cos(ue),ln=Math.min(Wt,12-Wt)*.056,Qs=ae;for(let oi of Gt){let{x:Vi,z:Kr}=oi.position,Gi=Vi*Ze+Kr*re,jr=Math.abs(Vi*re-Kr*Ze);ln+=Gi>0&&jr<(oi.userData.feature.radius||20)+8?12:Math.max(0,18-jr)*.09}for(let oi of[-8,0,8]){let Vi=0;for(let Gi=10;Gi<Math.min(298,Pt*.85);Gi+=3){let jr=Math.floor(160+(Gi*Ze+oi*re)*.5),Af=Math.floor(160+(Gi*re-oi*Ze)*.5),Nc=Ut[Af*320+jr]*2;Nc<=X+1.75||(Vi=Math.max(Vi,(Nc-X+2)/Gi))}let Kr=Math.min(3,Vi);ln+=Kr*(oi?.38:1.45),oi||(Qs=Dn(Math.atan(Vi)+.085,ae,.96))}ln<pe&&(pe=ln,oe=ue,sn=Qs)}he=oe,ae=sn,Nt(Pt);let qt=X*(X>170?.51:.46);h.cursor.set(0,qt,0),h.target.set(0,qt,0),r.position.set(Pt*Math.sin(he)*Math.cos(ae),h.target.y+Pt*Math.sin(ae),Pt*Math.cos(he)*Math.cos(ae)),h.update(),ke&&(C={pos:r.position.clone(),aim:qt,dist:Pt,az:he,w:innerWidth,h:innerHeight})}function Zs(T){if(T.kanazawaMatched===!1){let X=l.children.find($=>$.userData.feature?.model===dn.id);if(X){l.remove(X),delete X.userData.feature,X.geometry.dispose();let $=l.children.filter(Ut=>Ut.userData.feature);_t=$.length>0,_e=$.some(Ut=>lt?.model===Ut.userData.feature?.model),lt?.model===dn.id&&(delete lt.model,delete lt.height,delete lt.radius),Re.shadowMap.needsUpdate=!0}}e++;let et=S.image.data;for(let X=0;X<et.length;X++)et[X]=Math.max(T.elevations[X],et[X]);S.needsUpdate=!0;let nt=A.image.data;if(pn)for(let X=0;X<nt.length;X++)nt[X]=Math.max(T.mask[X],nt[X]);else{for(let X=0;X<T.mask.length;X++)nt[2*X]=Math.max(T.mask[X],nt[2*X]);if(T.fringe)for(let X=0;X<T.fringe.length;X++)nt[2*X+1]=Math.max(T.fringe[X],nt[2*X+1])}A.needsUpdate=!0,k(T.pos,T.col,T.uv,T.idx,I),st+=T.count;let xt=[];if(j.add(T.trees),Q.add(T.grass),!lt?.height&&T.grass&&(!lt?.top||lt.top<6)){for(let X=0;X<T.trees.length;X+=3)T.trees[X]**2+T.trees[X+1]**2<21**2&&Ke++;for(let X=0;X<T.grass.length;X+=2)if(T.grass[X]**2+T.grass[X+1]**2<14**2){N=!0;break}N&&(h.minDistance=Ke>4?53:Ke>2?33:18)}pn||mf(xt,T.cars,T.lights||[],D?.street,l,F,U),ut(z,xt);for(let X of T.poi)it.push({...yt(X.x,X.z),en:X.en,zh:X.zh,name:tl?X.zh:Nn==="ja"&&X.ja?X.ja:X.en,ja:X.ja,type:X.type.replaceAll("_"," "),k:X.k,rank:X.rank});it.sort((X,$)=>X.rank-$.rank),Re.shadowMap.needsUpdate=!0,wt(!0),e===1&&vt>1&&(n(),Ne("firstTile"))}function ls(T=!1){n(),!T&&!vt&&ee&&Jt===void 0&&(Jt=performance.now()),qn(),document.body.dataset.ready="1",wt(),Ne("drawn",{buildings:st,...T?{partial:!0}:{}})}function Js(){if(G||!be)return;let T=Math.max(r.position.distanceTo(h.target),Math.min(1680,be/r.aspect));Nt(T),r.position.sub(h.target).setLength(T).add(h.target),h.update()}function Bi(){let T=l.children.filter(nt=>nt.userData.feature);if(!Pe&&!kt&&e===0&&T.length===1){let nt=T[0];if(_e&&lt?.model===nt.userData.feature.model){be={kanazawa:165,kasai:177,station:532,sensoji:87,osaka:80}[nt.userData.feature.model]||0,Js();let xt=li(lt.model);if(xt?.sidewalk&&!G){let X=Bc(nt.geometry,xt.sidewalk),$=Qr(xt,innerWidth,innerHeight,Dt,r.fov,!0);r.position.sub(h.target).setLength($),h.target.set(nt.position.x,lt.height*.5,nt.position.z),h.cursor.copy(h.target),r.position.add(h.target),Nt($),h.update();let Ut=Rc(s,nt,$,[M,x]);Pe=()=>{Ut(),X()}}else Pe=Rc(s,nt,r.position.distanceTo(h.target),[M,x]);Re.shadowMap.needsUpdate=!0}}let et=!!Pe&&e===0&&navigator.onLine===!1;if(n(et),!_e){Ne("firstTile"),wt(!0);return}document.body.dataset.ready="1",Ne("drawn",{buildings:st,partial:!0,displayOnly:et}),wt(!0)}function Jr(){f.className="",f.style.pointerEvents="none",ne(),f.textContent=on("Drawing the neighbourhood\u2026","\u6B63\u5728\u7ED8\u5236\u8857\u533A\u2026");let T=ht;Mt=setTimeout(()=>{T===ht&&!ee&&!me&&Zn(on("Still loading this place\u2026","\u4ECD\u5728\u52A0\u8F7D\u6B64\u5904\u8857\u533A\u2026"))},4600)}function cs(){clearTimeout(Mt),f.removeAttribute("style"),f.className="",f.textContent=""}function Zn(T){let et=ht;f.className="fail",f.style.cssText="padding:0 7px 0 14px;min-height:44px;display:flex;align-items:center",ne(),f.textContent=T;let nt=document.createElement("button");nt.style.cssText="min-height:44px;min-width:44px;margin-left:4px;max-width:52%;overflow-wrap:anywhere",T||(f.style.padding="0 10px",nt.style.maxWidth="100%",nt.style.marginLeft="0"),nt.textContent=on("Retry","\u91CD\u8BD5"),nt.onclick=()=>{et===ht&&f.contains(nt)&&ki(lt,!0)},f.append(nt)}function hs(){if(!me){if(vt=0,clearTimeout(tt),ft?.abort(),at?.terminate(),at=null,ee){cs(),ls(!0),st||Zn("");return}me=!0,zi=null,clearTimeout(Mt),Zn(on("Street detail unavailable.","\u6682\u65F6\u65E0\u6CD5\u52A0\u8F7D\u5468\u8FB9\u5730\u56FE")),(_t||e)&&Bi()}}let zi,Ks;async function el(T,et,nt,xt,X){try{at=new Worker("street-worker-f5024ecca4.js"),at.onerror=()=>{T===ht&&!nt.aborted&&hs()};let $=Date.now()-Ks,Ut=navigator.onLine!==!1,Me=Ut&&(xt||$>=3600*1e3||$<0);if(!zi||Me){{let qt=window.__journeyIndex;delete window.__journeyIndex;let Wt;if(qt&&!xt&&Ut&&Date.now()-qt.at<14500&&Date.now()>=qt.at){nt.addEventListener("abort",qt.stop,{once:!0});try{Wt=await qt.result}finally{nt.removeEventListener("abort",qt.stop)}}else qt?.stop(),Wt=(await(await Rn("https://tiles.openfreemap.org/planet",nt,Ut?"no-cache":"default","high")).json()).tiles[0];if(typeof Wt!="string"||!/^https:\/\/tiles\.openfreemap\.org\/planet\/[A-Za-z0-9_-]+\/\{z\}\/\{x\}\/\{y\}\.pbf$/.test(Wt))throw Error("source");if(T!==ht||nt.aborted)return;zi=Wt}Ks=Date.now()}if(T!==ht||nt.aborted)return;let Gt=16384,Zt=(ct.lon+180)/360*Gt,Pt=(1-Math.asinh(Math.tan(ct.lat*ss))/Xr)*Gt/2,ae=4007501669e-2/Gt*Math.cos(ct.lat*ss),pe=[];for(let qt=Math.floor(Zt)-1;qt<=Math.floor(Zt)+1;qt++)for(let Wt=Math.floor(Pt)-1;Wt<=Math.floor(Pt)+1;Wt++){let ue=(qt-Zt)*ae,Ze=(Wt-Pt)*ae,re=Math.hypot(Math.max(0,ue,-ue-ae),Math.max(0,Ze,-Ze-ae));re<930&&Wt>=0&&Wt<Gt&&pe.push({i:(qt+Gt)%Gt,j:Wt,dx:ue,dz:Ze,dist:re,primary:qt===Math.floor(Zt)&&Wt===Math.floor(Pt)})}rt=pe.sort((qt,Wt)=>qt.dist-Wt.dist||Number(Wt.primary)-Number(qt.primary)).slice(0,pn?2:4),vt=rt.length;let oe=0,sn=(qt=!1)=>{T!==ht||me||nt.aborted||(qt&&vt>1&&(clearTimeout(Mt),Zn(on("Street detail unavailable.","\u6682\u65F6\u65E0\u6CD5\u52A0\u8F7D\u5468\u8FB9\u5730\u56FE"))),--vt||(clearTimeout(tt),at?.terminate(),at=null,ee?ls(oe!==rt.length):hs()))};at.onmessage=({data:qt})=>{qt.key?.batch!==ht||me||nt.aborted||(!qt.error&&(qt.idx.length||qt.trees.length||qt.cars.length||qt.lights?.length||qt.poi.length)&&(Zs(qt),oe++,qt.key.primary&&(ee=!0,cs(),vt>1&&qn())),sn(qt.key.primary&&!ee))};for(let{i:qt,j:Wt,dx:ue,dz:Ze,primary:re}of rt)Rn(zi.replace("{z}",14).replace("{x}",qt).replace("{y}",Wt),nt,Me?"no-cache":"default",re?"high":"auto").then(ln=>ln.arrayBuffer()).then(async ln=>{if(T!==ht||!at||nt.aborted)return;let Qs=ln.byteLength&&et?await et.mask():[];T===ht&&at&&!nt.aborted&&at.postMessage({buffer:ln,key:{batch:T,primary:re},dx:ue,dz:Ze,size:ae,models:Qs,low:pn,plainTarget:!!X&&!Qs.some(oi=>oi[3]===X),tileX:qt,tileY:Wt},[ln])}).catch(()=>sn(re))}catch{T===ht&&hs()}}function ki(T,et=!1){if(!T||!Number.isFinite(T.lon)||!Number.isFinite(T.lat))return;Ht=null;let nt=ke&&T.address===!0&&ct?.address===!0&&T.name===ct.name&&T.vicinity===ct.vicinity&&!T.fit&&!ct.fit&&C?.w===innerWidth&&C.h===innerHeight&&!Fe&&!_t&&!me&&e===rt.length&&performance.now()-Jt<6e4,xt=!et&&!kt&&(navigator.onLine===!1||nt)&&ee&&!vt&&T.lat===ct?.lat&&T.lon===ct.lon;xt?(Le(),Rt()):(qe(),ft=new AbortController,delete document.body.dataset.ready);let X=ht,$=ft.signal;ct=T,G=!1,Vt=111319.49*Math.cos(ct.lat*ss),lt={...T,framed:!1};let[Ut,Me]=dt(Xs),Gt=Math.hypot(Ut,Me)<Xs.radius&&Vc(T),Zt=$x.filter(re=>re.model&&Math.hypot(...dt(re))<(re.model===dn.id?625:770)),Pt=xt&&!_e?null:Gt?{...Xs,name:Nn==="ja"?"\u845B\u897F\u81E8\u6D77\u6C34\u65CF\u5712":Nn==="zh-Hant"?"\u845B\u897F\u81E8\u6D77\u6C34\u65CF\u9928":tl?"\u845B\u897F\u4E34\u6D77\u6C34\u65CF\u9986":"Tokyo Sea Life Park",type:on("Landmark","\u5730\u6807")}:Zt.find(re=>kc(T,re,Ys[re.id],dt)),ae=Zt.filter(re=>re===Pt||!Gc(re,dt));if(!Pt&&!T.fit&&(lt.address=!0,delete lt.model,delete lt.height,delete lt.radius),Gt&&!xt){_e=!0;let re=uf(k,F,w,p,U);re.position.set(Ut,0,Me),re.userData.feature={...Pt,lat:T.lat,lon:T.lon},_t=!0,Re.shadowMap.needsUpdate=!0}Pt&&(lt={...Pt,...lt,height:Pt.height});let pe=li(Pt?.model);R.value=pe?.sidewalk?.49:pe?.178:0,pe&&(lt.address=!1,lt.model=Pt.model,h.minDistance=Math.min(55,Math.max(3.25,Pt.height*.85))),T.id?.startsWith("p:")&&(lt={...lt,id:T.id.slice(2),kind:"trip"});let oe=Pt?.height||0;H.value=ae.some(re=>re.model==="paris")?1:0,b(pe?.sidewalk?47:oe>400?525:oe>145?430:oe>70?315:236),s.fog.density=pn?.00104:88e-5;let sn=Math.max(.49,(innerHeight-Dt.top-Dt.bottom)/innerHeight);he=pe?pe.azimuth:Pt?.model===dn.id?dn.azimuth:Gt?-2.19:Pt?.model==="empire"?-1.06:Pt?.model==="sapporotower"?-.75:Pt?.model==="station"?-1.92:Pt?.model==="shibuya"?-1.18:Pt?.model==="sensoji"?.68:.47;let qt=pe?Qr(pe,innerWidth,innerHeight,Dt,r.fov):Pt?.model===dn.id?Cc(innerWidth,innerHeight,Dt,r.fov):Gt?gt():Pt?.model==="station"?Math.min(855,Math.max(390,295/sn,406/r.aspect)):Pt?.model==="sensoji"?Math.max(210,155/sn):oe?Dn(oe*1.91/sn,oe<110?Math.min(238,149/sn):218,1830):Dn((T.span||.44)*1140,260,640),Wt=pe?pe.elevation:Pt?.model===dn.id?dn.elevation:Gt?.52:Pt?.model==="station"?.77:Pt?.model==="shibuya"?.67:oe>380?.6:oe>110?.555:oe?.59:T.address?.53:.76;Nt(qt),Kt=!1,se=0;let[ue,Ze]=Pt&&(pe||!T.address)?dt(Pt):[0,0];if(pe?.sidewalk&&(ue+=Math.sin(pe.yaw)*pe.sidewalk,Ze+=Math.cos(pe.yaw)*pe.sidewalk),h.cursor.set(ue,oe*.5,Ze),h.target.set(ue,oe*.5,Ze),r.position.set(ue+qt*Math.sin(he)*Math.cos(Wt),h.target.y+qt*Math.sin(Wt),Ze+qt*Math.cos(he)*Math.cos(Wt)),h.update(),wt(!0),xt||cs(),Math.abs(T.lat)>85.05){f.textContent=on("Street coverage ends at 85\xB0","\u6B64\u7EAC\u5EA6\u6682\u65E0\u8857\u533A\u6570\u636E");return}if(xt&&nt){let re=C;he=re.az,Nt(re.dist),lt.framed=!0,h.cursor.set(0,re.aim,0),h.target.copy(h.cursor),r.position.copy(re.pos),h.update()}if(xt)return ls(e!==rt.length);Jr(),tt=setTimeout(()=>{X===ht&&hs()},14500),(ae.length||Gt)&&(Bt=new AbortController,Fe=yf(ae,(re,ln)=>Yr(re,X,ln),Gt?[Pt]:[],dt,Bt)),el(X,Fe,$,et,Pt?.model)}function js(){G=!0;let T=Dn(r.position.distanceTo(h.target),380,840);h.cursor.set(0,0,0),h.target.set(0,0,0),r.position.set(0,T,T*.24),h.update(),wt(!0)}let ai=!1,v=null,L=0,K=0,W=0,Y=T=>parent.__tripMap?.inJapanShare?.(T.lat,T.lon);function St(){let T=v?.map;if(!T)return;let et=Math.min(1,innerHeight*.68/Math.max(1,Dt.top+Dt.bottom),innerWidth*.65/Math.max(1,Dt.left+Dt.right));T.setPadding(Object.fromEntries(Object.entries(Dt).map(([nt,xt])=>[nt,xt*et])))}function Rt(T=!1){let et=v;et&&(v=null,Kt=!1,clearTimeout(K),et.view.destroy(),et.layer.remove(),delete document.body.dataset.area,Ne("district",{on:!1}),Re.domElement.inert=!1,u.inert=!1,f.inert=!1,T&&(r.position.sub(h.target).setLength(Math.min(et.initial,Ft*.82)).add(h.target),h.update(),wt(!0)))}function bt(T){return v?v.shown?(v.view.zoom(T),!0):(T>0?Rt(!0):v.pending=Math.max(-2,(v.pending||0)-1),!0):!1}function Et(T){if(v||performance.now()<W||navigator.onLine===!1||!Y(lt))return;Y(T)||(T={...lt,az:T.az});let et=document.createElement("div");et.style.cssText="position:fixed;inset:0;z-index:3;visibility:hidden;background:#eeeae5",document.body.append(et);let nt=v={layer:et,initial:r.position.distanceTo(h.target)},xt=()=>{nt===v&&(Rt(),W=performance.now()+1800,Ne("districtMessage",{message:on("Street detail unavailable.","\u6682\u65F6\u65E0\u6CD5\u52A0\u8F7D\u5468\u8FB9\u5730\u56FE")}))};nt.view=$u(et,{regional:!0,zh:tl,lang:Nn,pinName:on("Dropped pin","\u5730\u56FE\u6807\u8BB0"),origin:lt,center:T,zoom:14.3,bearing:-T.az/ss,onRegionalMap:X=>{if(v!==nt)return;nt.map=X,St();let $=()=>{if(v!==nt||!nt.shown)return;let{lat:Ut,lng:Me}=X.getCenter().wrap(),Gt=4007501669e-2*Math.cos(Ut*ss)/(512*2**X.getZoom()),Zt=[1,2,5,10,20,50,100,200,500,1e3,2e3,5e3,1e4,2e4,5e4,1e5,2e5,5e5,1e6].filter(Pt=>Pt<=Gt*88).pop()||1;Ne("view",{lat:Ut,lon:Me,span:Gt*innerWidth/1e3,scalePx:Zt/Gt,scale:Zt>=1e3?Zt/1e3+" km":Zt+" m",az:-X.getBearing()*ss})};nt.measure=$,X.on("moveend",$)},ready:()=>{nt===v&&(clearTimeout(K),nt.shown=!0,et.style.visibility="visible",Re.domElement.inert=!0,u.inert=!0,f.inert=!0,document.body.dataset.area="region",Ne("district",{on:!0}),Ne("firstTile"),nt.measure?.(),nt.pending&&nt.view.zoom(nt.pending))},error:xt,onUnavailable:xt,select:X=>{if(nt===v){if(!Y(X)){nt.view.set(nt.pin||lt);return}nt.pin=X,Ne("pick",{name:X.n,lat:X.lat,lon:X.lon,type:on("Place","\u5730\u70B9")})}},onDetail:X=>{if(nt!==v)return;let $=Math.hypot(...dt(X)),Ut=nt.pin&&Math.hypot((X.lon-nt.pin.lon)*Vt,(X.lat-nt.pin.lat)*111319.49)<2e3;if(!Y(X)||$>5e4&&!Ut)return Ne("districtMessage",{message:on("Tap the ground to place your pin.","\u8BF7\u8F7B\u70B9\u5730\u9762\u653E\u7F6E\u6807\u8BB0\u3002")}),!1;Rt($<25),$>=25&&ki({...X,name:"",address:!0,span:.34})}}),nt.view.setTime(L),et.addEventListener("pointerdown",()=>Ne("touch"),{passive:!0}),et.addEventListener("wheel",()=>Ne("mapInteraction"),{passive:!0}),K=setTimeout(()=>{v===nt&&!nt.shown&&Ne("districtMessage",{message:on("Drawing the neighbourhood\u2026","\u6B63\u5728\u7ED8\u5236\u8857\u533A\u2026")})},550)}let Ft=780,Kt=!1,se=0;function Nt(T){let et=lt?.address&&T>1550;Ft=Dn(T*1.28,780,et?Math.max(1740,T*1.12):1740);let nt=pn?725:Math.min(850,1230/Math.max(1,r.aspect));h.maxDistance=ai?Math.min(2400,Math.max(Ft,T*1.38)):Math.min(et?Math.max(1870,Ft):1870,Math.max(T+5,Yn.has("tour")?Ft:nt))}function le(){if(!(!(ai||Yn.has("tour"))||!ct||pt||kt||Kt)&&!(r.position.distanceTo(h.target)<Ft-.05)){if(ai){Et({...yt(h.target.x,h.target.z),az:h.getAzimuthalAngle()});return}Kt=!0,Ne("overview",{...yt(h.target.x,h.target.z),az:h.getAzimuthalAngle()})}}function He(T){Ne("mapInteraction"),G=!0,!bt(T)&&(r.position.sub(h.target).multiplyScalar(T>0?.72:1.4).add(h.target),h.update(),wt(!0),T<0&&le())}h.addEventListener("start",()=>{G=!0,se=r.position.distanceTo(h.target)}),h.addEventListener("end",()=>{se=0}),h.addEventListener("change",()=>{if(se&&!v?.shown){let T=r.position.distanceTo(h.target);T>se+.1?le():T<se-.1&&v&&Rt(),se=T}wt(!0)});let ge,xe=Re.domElement;xe.addEventListener("wheel",T=>{Ne("mapInteraction"),T.deltaY>0&&le()},{passive:!0});let Ie=null,Ot=T=>T.target.closest?.("#pins button");function Le(){ge=null,Ie&&(Ie.cancel=!0)}document.addEventListener("pointerdown",T=>{if(T.pointerType!=="touch"){Ie=null;return}if(!T.isPrimary){Le();return}let et=Ot(T);Ie=et||T.target===xe?{pin:et,id:et?._placeId,name:et?.textContent,x:T.clientX,y:T.clientY}:null},!0);let ye=T=>{Ie&&Math.hypot(T.clientX-Ie.x,T.clientY-Ie.y)>7&&Le()};document.addEventListener("pointermove",ye,!0),document.addEventListener("pointerup",T=>{if(ye(T),!Ie||Ie.cancel)return;let et=document.elementFromPoint(T.clientX,T.clientY);et!==xe&&!u.contains(et)&&Le()},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&Le()}),document.addEventListener("freeze",Le),addEventListener("pagehide",Le),document.addEventListener("pointercancel",Le,!0),document.addEventListener("contextmenu",Le,!0),document.addEventListener("click",T=>{if(!Ie||!T.detail)return;let{pin:et,id:nt,name:xt,cancel:X}=Ie;Ie=null;let $=!X&&!pt&&!v&&!kt&&et&&nt===et._placeId&&xt===et.textContent&&(T.target===xe||Ot(T))&&u.contains(et)&&et.getClientRects().length&&getComputedStyle(et).visibility==="visible";$&&et===Ot(T)||(T.preventDefault(),T.stopPropagation(),$&&et.click())},!0),xe.addEventListener("pointerdown",T=>{ge=T.isPrimary?[T.clientX,T.clientY]:null,Ne("touch")}),xe.addEventListener("pointercancel",()=>{ge=null}),xe.addEventListener("pointermove",T=>{ge&&Math.hypot(T.clientX-ge[0],T.clientY-ge[1])>7&&(ge=null)}),document.addEventListener("pointerup",T=>{let et=ge;if(ge=null,!et||pt||v||Math.hypot(T.clientX-et[0],T.clientY-et[1])>7||!ct)return;let nt=new Us;nt.setFromCamera({x:T.clientX/innerWidth*2-1,y:1-T.clientY/innerHeight*2},r);let xt=nt.intersectObjects(l.children.filter($=>!$.isInstancedMesh),!1)[0];if(Pe&&!xt)return;let X=xt?.point||nt.ray.intersectPlane(new mn(ri(0,1,0),0),ri());if(X&&Math.hypot(X.x,X.z)<1200){let $=xt?.object.userData.feature,Ut=$||yt(X.x,X.z);if($&&!kt&&rs){Ne("pick",lt?.kind==="trip"&&lt?.model===$.model?lt:$);return}Ht=ke&&!kt&&!$?{lat:Ut.lat,lon:Ut.lon,y:X.y}:null,Ne("tap",{lat:Ut.lat,lon:Ut.lon})}else if((kt||!rs||Yn.has("tour"))&&(js(),!f.textContent)){f.className="fail",f.textContent=on("Tap the ground to place your pin.","\u8BF7\u8F7B\u70B9\u5730\u9762\u653E\u7F6E\u6807\u8BB0\u3002");let $=ht;setTimeout(()=>{$===ht&&!f.querySelector("button")&&(f.textContent="")},2100)}}),addEventListener("keydown",T=>{T.key==="Escape"?v?Rt(!0):Ne("esc"):!v?.shown&&["=","+","-"].includes(T.key)&&He(T.key==="-"?-1:1)}),addEventListener("message",T=>{let et=T.data;if(!(T.source!==parent||T.origin!==location.origin||et?.tk!==1))switch(et.t){case"go":ki(Number.isFinite(et.lat)?et:as.find(nt=>nt.id===et.id)||as.find(nt=>nt.id===rs)||as[0]);break;case"districtBack":Rt(!0);break;case"creditHost":ai=!!et.jp&&!!rs&&!Yn.has("tour"),t=!0,i.hide();break;case"pause":et.on&&Le(),pt=et.on,pt||(Kt=!1,wt());break;case"show":zt=!!et.k.names,et.k.trip===void 0&&(de=zt),wt();break;case"places":It=et.list,It.some(_)||(Ht=null),wt();break;case"plan":Le(),js();break;case"draft":{Le(),Number.isFinite(et.lat)&&(Rt(),Ae());let nt=kt;kt=Number.isFinite(et.lat)?et:null,kt&&(!ct||et.fly&&Math.hypot(...dt(kt))>350)&&ki({...kt,span:.32}),kt&&!nt&&rs&&js(),wt();break}case"sel":mt=et.id,wt();break;case"insets":Dt=et.k,Xt();break;case"avoid":Array.isArray(et.rects)&&et.rects.length<=8&&et.rects.every(nt=>Array.isArray(nt)&&nt.length===4&&nt.every(Number.isFinite))&&(At=et.rects,wt());break;case"zoom":He(et.k);break;case"north":{if(v?.map){v.map.resetNorth();break}let nt=r.position.sub(h.target);nt.set(0,nt.y,Math.hypot(nt.x,nt.z)).add(h.target),h.update(),Ne("north",{to:0});break}case"light":ie(et.k);break}}),addEventListener("resize",Xt),document.addEventListener("visibilitychange",()=>wt()),addEventListener("pagehide",T=>{T.persisted||(Lt=!0,i.destroy(),qe(),h.dispose(),D?.dispose(),A.dispose(),S.dispose(),p.dispose(),z.dispose(),j.dispose(),Q.dispose(),q.dispose(),Re.dispose(),Re.forceContextLoss())}),xe.addEventListener("webglcontextlost",()=>{Lt||Ne("error")}),window.placesInView=T=>{if(Lt||!ct||typeof T!="string"||T.length>96)return[];let et=X=>String(X||"").normalize("NFKD").toLowerCase().replace(/[\p{Mark}\s’'.,-]+/gu,""),nt=et(T);if(nt.length<2)return[];let xt=[];for(let X of it)if([X.name,X.en,X.zh,X.ja].some($=>et($).includes(nt))&&!(!X.name||xt.some($=>$.n===X.name&&Math.abs($.lat-X.lat)+Math.abs($.lon-X.lon)<3e-4))&&(xt.push({n:X.name,lat:X.lat,lon:X.lon,exact:!1,detail:X.ja!==X.name?X.ja:""}),xt.length===16))break;return xt},window.cityStats=()=>({display:!!Pe,frameModel:lt?.model||null,aimOffset:Math.hypot(h.target.x,h.target.z),appliedTiles:e,buildings:st,landmark:_t,focusTile:ee,focusModel:_e,missingTiles:me,models:{...Fe?.status},tiles:rt?.length||0,remaining:vt,triangles:Re.info.render.triangles,draws:Re.info.render.calls,geometries:Re.info.memory.geometries,heap:performance.memory?.usedJSHeapSize,ready:document.body.dataset.ready==="1"}),ie({hour:16,alt:.42,night:0}),Xt(),Ne("ready",{featured:tv,towns:[]}),parent===self&&ki(as.find(T=>T.id===rs)||as[0])}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
