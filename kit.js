/* Black Pine: guns, skins, characters and clothes. Edit the lists below to add your own. */
'use strict';
const KIT = {
  // kind 'side' = small gun with endless ammo, 'main' = big gun. zoom = view size when aiming (smaller is closer).
  GUNS: [
    {id:'pistol',   name:'Ranger pistol', kind:'side', cost:0,   damage:36,  rate:.2,  mag:14, reload:1.25, spread:.006, kick:.02,  reserve:Infinity, give:0, zoom:.8,  note:'Quick and reliable'},
    {id:'revolver', name:'Magnum',        kind:'side', cost:250, damage:105, rate:.48, mag:6,  reload:1.9,  spread:.004, kick:.05,  reserve:Infinity, give:0, zoom:.76, note:'Six huge shots'},
    {id:'smg',      name:'Hornet SMG',    kind:'main', cost:0,   damage:22,  rate:.072,mag:34, reload:1.6,  spread:.02,  kick:.009, reserve:170, give:80, zoom:.74, note:'Sprays very fast'},
    {id:'shotgun',  name:'Pump shotgun',  kind:'main', cost:150, damage:18,  rate:.8,  mag:7,  reload:2.1,  spread:.05,  kick:.06,  reserve:35,  give:16, zoom:.84, pellets:9, note:'Throws them backwards'},
    {id:'rifle',    name:'Field rifle',   kind:'main', cost:300, damage:32,  rate:.1,  mag:30, reload:1.8,  spread:.01,  kick:.013, reserve:150, give:60, zoom:.6,  note:'Strong at any range'},
    {id:'sniper',   name:'Longshot',      kind:'main', cost:500, damage:240, rate:1.05,mag:5,  reload:2.2,  spread:.001, kick:.07,  reserve:25,  give:10, zoom:.26, pierce:3, scope:1, note:'Goes through three at once'}
  ],
  // pattern: 0 plain, 1 camo, 2 checked, 3 tiger, 4 carbon, 5 fade, 6 digital, 7 magma (moves), 8 aurora (moves)
  SKINS: [
    {id:'factory', name:'Factory',    cost:0,   pattern:-1},
    {id:'moss',    name:'Moss camo',  cost:60,  pattern:1, colors:['#4b5a35', '#29331f', '#7d7550'], size:22},
    {id:'frost',   name:'Frost',      cost:90,  pattern:6, colors:['#dfe8ec', '#93a9b5', '#5b7180'], size:80},
    {id:'tiger',   name:'Tiger',      cost:130, pattern:3, colors:['#e2761b', '#17120e', '#f4c06a'], size:30},
    {id:'carbon',  name:'Red carbon', cost:170, pattern:4, colors:['#16191b', '#2d3336', '#c3201c'], size:120},
    {id:'sunset',  name:'Sunset',     cost:210, pattern:5, colors:['#ff5a36', '#7a2a86', '#ffc04a'], size:3},
    {id:'gold',    name:'Solid gold', cost:400, pattern:0, colors:['#f0b429', '#f0b429', '#f0b429'], metal:1, size:1},
    {id:'magma',   name:'Magma',      cost:550, pattern:7, colors:['#1a1311', '#ff5a14', '#ffd76a'], size:26},
    {id:'aurora',  name:'Aurora',     cost:700, pattern:8, colors:['#0b1f33', '#27e0a0', '#7b5cff'], size:9}
  ],
  // perk changes the start of a run
  CHARS: [
    {id:'kavi', name:'Kavi',  role:'Assault',  cost:0,   skin:'#9a6844', hair:'#15100d', eyes:'#4a2d18', cut:'fade',  beard:.55, body:'m', note:'15% more ammo', perk:p => p.ammo *= 1.15},
    {id:'mara', name:'Mara',  role:'Scout',    cost:0,   skin:'#d6a184', hair:'#5a2c17', eyes:'#5f7a4a', cut:'tail',  beard:0,   body:'f', note:'Moves 8% faster', perk:p => p.speed *= 1.08},
    {id:'duke', name:'Duke',  role:'Heavy',    cost:150, skin:'#c08a68', hair:'#3a2416', eyes:'#5a7f96', cut:'bald',  beard:1,   body:'h', note:'25 more health', perk:p => { p.maxHp += 25; p.hp += 25; }},
    {id:'zuri', name:'Zuri',  role:'Medic',    cost:220, skin:'#6b432d', hair:'#120e0d', eyes:'#3a2214', cut:'curly', beard:0,   body:'f', note:'2 extra medkits', perk:p => p.meds += 2},
    {id:'tor',  name:'Tor',   role:'Marksman', cost:320, skin:'#cfa68a', hair:'#8f8c84', eyes:'#6f93a8', cut:'short', beard:1,   body:'m', note:'Headshots do 20% more', perk:p => p.head *= 1.2},
    {id:'shade',name:'Shade', role:'Demolition', cost:500, skin:'#b98a6c', hair:'#0b0c0d', eyes:'#8fb6c9', cut:'bald', beard:0, mask:'#14171a', body:'m', note:'2 extra grenades', perk:p => p.bombs += 2}
  ],
  // top / legs: [pattern, colour, colour, colour, size]; gear = armour colour ('' = none), pack = backpack, helmet = helmet colour
  OUTFITS: [
    {id:'ranger',  name:'Ranger',      cost:0,   top:[1, '#5c6447', '#3c4330', '#7b7355', 11], legs:[1, '#5c6447', '#3c4330', '#7b7355', 11], gear:'#5a5640', helmet:'#565b43', pack:1},
    {id:'desert',  name:'Desert',      cost:50,  top:[1, '#b39c74', '#8a7350', '#cdbb95', 10], legs:[1, '#b39c74', '#8a7350', '#cdbb95', 10], gear:'#8d7650', helmet:'#a08a61', pack:1},
    {id:'police',  name:'Riot unit',   cost:80,  top:[0, '#27303b'], legs:[0, '#1c232c'], gear:'#14181d', helmet:'#171c22'},
    {id:'camo',    name:'Jungle',      cost:120, top:[3, '#4c6138', '#232c1c', '#7c7a48', 12], legs:[3, '#4c6138', '#232c1c', '#7c7a48', 12], gear:'#3b4030', helmet:'#3f4a30', pack:1},
    {id:'snow',    name:'Arctic',      cost:160, top:[6, '#dde5e8', '#a3b3bb', '#6d808a', 34], legs:[6, '#dde5e8', '#a3b3bb', '#6d808a', 34], gear:'#a9b4b8', helmet:'#cfd8dc', pack:1},
    {id:'night',   name:'Night ops',   cost:220, top:[4, '#1d2226', '#272e33', '#2f383d', 90], legs:[0, '#171b1f'], gear:'#101316', helmet:'#14181b'},
    {id:'tiger',   name:'Tiger squad', cost:300, top:[3, '#d9711c', '#17120e', '#f0b865', 13], legs:[0, '#1c1a19'], gear:'#1c1613', helmet:'#1c1613'},
    {id:'aurora',  name:'Aurora',      cost:600, top:[8, '#0b1f33', '#27e0a0', '#7b5cff', 4], legs:[4, '#10161c', '#1b242c', '#27e0a0', 80], gear:'#0c1218', helmet:'#0f1a24'}
  ],
  HATS: [
    {id:'helmet', name:'Combat helmet', cost:0}, {id:'none', name:'None', cost:0}, {id:'santa', name:'Santa hat', cost:0}, {id:'cap', name:'Cap and headset', cost:40}, {id:'beanie', name:'Watch cap', cost:60},
    {id:'beret', name:'Red beret', cost:110}, {id:'boonie', name:'Boonie hat', cost:140}, {id:'gas', name:'Gas mask', cost:260}, {id:'crown', name:'Crown', cost:800}
  ]
};

/* ---------- Everything below turns those lists into 3D models ---------- */
function buildKit({T, M, join, slab, box, tube, env, gritB, std, touch, aniso, JOINTS}) {
const time = {value:0};
const GLSL = `
uniform int kA, kB; uniform vec3 cA[3], cB[3]; uniform float sA, sB, kT; varying vec3 vK; varying vec2 vZ;
float kh(vec3 p){ return fract(sin(dot(p, vec3(12.99, 78.23, 37.71))) * 43758.55); }
float kn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(kh(i),kh(i+vec3(1,0,0)),f.x),mix(kh(i+vec3(0,1,0)),kh(i+vec3(1,1,0)),f.x),f.y), mix(mix(kh(i+vec3(0,0,1)),kh(i+vec3(1,0,1)),f.x),mix(kh(i+vec3(0,1,1)),kh(i+vec3(1,1,1)),f.x),f.y), f.z); }
vec4 kit(int k, vec3 p, vec3 a, vec3 b, vec3 c, float s){
  if (k == 1) { vec3 q = p*s; float n = kn(q)*.65 + kn(q*2.3+9.)*.35, m = kn(q*.9+31.)*.65 + kn(q*2.1+3.)*.35; return vec4(n > .56 ? b : m > .57 ? c : a, 0.); }
  if (k == 2) { vec2 q = vec2(p.x + p.z*.8, p.y)*s; float u = step(.5, fract(q.x)), v = step(.5, fract(q.y)); vec3 r = mix(a, b, (u+v)*.42); vec2 l = abs(fract(q*1.)-.25); r = mix(r, c, max(step(l.x,.02), step(l.y,.02))*.6); return vec4(r, 0.); }
  if (k == 3) { float w = kn(p*s*.8)*5., n = sin((p.y + p.z*.7)*s*3.4 + w + sin(p.x*s*2.)); return vec4(n > .45 ? b : mix(a, c, kn(p*s*.4)*.7), 0.); }
  if (k == 4) { vec2 q = vec2(p.x + p.z, p.y)*s; float w = step(.5, fract(q.x*.5 + step(.5, fract(q.y*.5))*.5)); float l = step(.93, fract((p.y*2. + p.z)*s*.075)); return vec4(mix(mix(a, b, w), c, l), 0.); }
  if (k == 5) { float t = clamp(p.z*s*.55 + .75, 0., 1.); return vec4(t < .5 ? mix(b, a, t*2.) : mix(a, c, t*2.-1.), 0.); }
  if (k == 6) { vec3 q = floor(p*s*1.6)/1.6; float n = kn(q*.32), m = kn(q*.27+17.); return vec4(n > .57 ? b : m > .6 ? c : a, 0.); }
  if (k == 7) { vec3 q = p*s; float n = abs(kn(q + vec3(0., kT*.25, 0.))*.6 + kn(q*2.2 - kT*.18)*.4 - .5), v = smoothstep(.028, .0, n); return vec4(mix(a, mix(b, c, v), smoothstep(.05, .012, n)), v*1.5 + smoothstep(.08, .02, n)*.4); }
  if (k == 8) { float n = kn(p*s + vec3(kT*.22, -kT*.15, kT*.1)), m = kn(p*s*1.7 - kT*.2); return vec4(mix(mix(a, b, smoothstep(.3, .7, n)), c, smoothstep(.45, .8, m)), .4*smoothstep(.35, .8, n)); }
  return vec4(a, 0.);
}`;
function dress(mat, all) {                      // gives a material two paintable areas
  const u = {kA:{value:0}, kB:{value:0}, cA:{value:[0, 1, 2].map(() => new T.Color('#888'))}, cB:{value:[0, 1, 2].map(() => new T.Color('#444'))}, sA:{value:1}, sB:{value:1}, kT:time};
  mat.defines = {...mat.defines, ...(all ? {KIT_ALL:''} : {})};
  mat.onBeforeCompile = s => { Object.assign(s.uniforms, u);
    s.vertexShader = 'varying vec3 vK; varying vec2 vZ;\n#ifndef KIT_ALL\nattribute vec2 zone;\n#endif\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = position;\n#ifdef KIT_ALL\nvZ = vec2(1., 0.);\n#else\nvZ = zone;\n#endif');
    s.fragmentShader = s.fragmentShader.replace('void main() {', GLSL + '\nvoid main() {\nvec4 kg = vec4(0.);').replace('#include <color_fragment>', '#include <color_fragment>\nif (max(vZ.x, vZ.y) > .02 && vZ.x >= vZ.y) { kg = kit(kA, vK, cA[0], cA[1], cA[2], sA); diffuseColor.rgb *= kg.rgb; } else if (vZ.y > .02) { kg = kit(kB, vK, cB[0], cB[1], cB[2], sB); diffuseColor.rgb *= kg.rgb; }').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += kg.rgb * kg.a;'); };
  mat.customProgramCacheKey = () => 'kit' + (all ? 1 : 0);
  mat.fill = (area, p) => { u['k' + area].value = Math.max(0, p[0]); [1, 2, 3].forEach(i => u['c' + area].value[i - 1].set(p[i] || p[1])); u['s' + area].value = p[4] || 1; }; return mat;
}

/* ---------- Guns ---------- */
const B = (x, y, z, w, h, d, a = 0) => [slab([[-d / 2, -h / 2], [d / 2, -h / 2], [d / 2, h / 2], [-d / 2, h / 2]], w, Math.min(.004, w * .2, h * .2, d * .2)), x, y, z, a], R = (r, l, x, y, z, n = 14) => [tube(r, r, l, n), x, y, z, Math.PI / 2], S = (p, w, x = 0, y = 0, z = 0, b) => [slab(p, w, b), x, y, z];
const rail = (z, l, y) => Array.from({length:Math.floor(l / .012)}, (_, i) => B(0, y, z - l / 2 + i * .012 + .006, .02, .006, .006)), guard = (z, y = .003) => S([[.01,.012],[.06,.01],[.057,-.02],[.018,-.023],[.02,-.017],[.051,-.014],[.053,.005],[.01,.006]], .008, 0, y, z, .001), trig = (z, y = .003) => S([[0,.008],[.006,.006],[.001,-.013],[-.005,-.012]], .006, 0, y, z, .001);
const grip = (z = .03, l = .09) => S([[.01,.018],[-.024,.016],[-.05 - l * .1,-l],[-.012 - l * .1,-l - .006],[-.004,-.03]], .027, 0, 0, z, .006), screws = (list, w) => list.flatMap(([y, z]) => [-1, 1].map(s => [tube(.003, .003, .002, 8), s * w, y, z, 0, 0, Math.PI / 2]));
const reflex = (y, z) => ({poly:[B(.0185, y + .022, z, .004, .046, .042), B(-.0185, y + .022, z, .004, .046, .042), B(0, y + .045, z, .041, .004, .042), B(0, y + .001, z + .006, .034, .01, .062)], dot:[y + .023, z]});
const MODELS = {
  pistol: () => ({ paint:[S([[-.05,.05],[.12,.05],[.12,.034],[.02,.03],[.0,-.0],[-.028,-.08],[-.068,-.076],[-.046,.02]], .024)], poly:[guard(-.004, .023), trig(-.022, .023), B(0, -.03, .036, .0265, .05, .022, -.3), B(0, .036, -.09, .02, .012, .04)], steel:screws([[.02, .03], [.036, -.03]], .0125),
    bolt:{paint:[S([[-.055,.0],[.135,.0],[.138,.02],[.13,.03],[-.055,.03]], .027, 0, .05, 0)], steel:[R(.0085, .02, 0, .066, -.142), B(0, .083, -.122, .004, .007, .006), B(-.006, .083, .045, .006, .008, .008), B(.006, .083, .045, .006, .008, .008), B(.0085, .072, -.035, .012, .014, .034), ...[0,1,2,3,4,5].flatMap(i => [B(0, .065, .018 + i * .006, .0285, .022, .002), B(0, .065, -.11 + i * .005, .0285, .018, .0016)])]},
    mag:{steel:[S([[-.012,.02],[.012,.02],[-.014,-.085],[-.04,-.08]], .017, 0, 0, .026)], poly:[S([[-.004,-.08],[-.056,-.076],[-.058,-.086],[-.004,-.09]], .025, 0, 0, .012)]}, tip:[0, .066, -.17], sight:.09, way:'mag', slide:1 }),
  revolver: () => ({ paint:[S([[-.05,.03],[.045,.03],[.06,.02],[.06,.012],[-.012,.008],[-.03,.0]], .022), S([[.0,.0],[.06,.0],[.06,.05],[.05,.066],[-.045,.066],[-.055,.04],[-.04,.03],[-.036,.055],[.03,.056],[.032,.03]], .02, 0, .012, -.0)], steel:[R(.0115, .19, 0, .064, -.155), S([[.05,.0],[.24,.0],[.24,.012],[.05,.016]], .016, 0, .036, 0), S([[.05,0],[.245,0],[.245,.006],[.05,.006]], .01, 0, .074, 0), ...rail(-.15, .16, .083), B(0, .09, -.238, .004, .014, .014), B(0, .088, .04, .014, .008, .008), S([[0,0],[-.012,.03],[-.026,.034],[-.012,.0]], .008, 0, .055, .035, .001), guard(-.006, .014), trig(-.024, .014)], wood:[S([[.0,.03],[-.03,.034],[-.042,.0],[-.064,-.066],[-.033,-.077],[-.012,-.025]], .026, 0, 0, .012, .008)],
    bolt:{steel:[[tube(.021, .021, .044, 18), 0, .05, -.02, Math.PI / 2], ...[0,1,2,3,4,5].map(i => [tube(.0062, .0062, .046, 10), Math.cos(i * 1.047) * .013, .05 + Math.sin(i * 1.047) * .013, -.02, Math.PI / 2])]}, tip:[0, .064, -.27], sight:.095, way:'cyl' }),
  smg: () => { const r = reflex(.084, -.05); return { paint:[S([[-.12,.008],[.13,.008],[.13,.075],[-.12,.078],[-.13,.05]], .038, 0, 0, -.045, .005), [tube(.0225, .0225, .15, 8), 0, .046, -.245, Math.PI / 2, 0, .4]], poly:[...r.poly, guard(-.002), grip(.028), S([[-.01,.0],[.03,.0],[.03,-.03],[-.01,-.03]], .032, 0, .008, -.1), S([[.02,.0],[-.01,.0],[-.03,-.075],[.0,-.075]], .024, 0, .015, -.245), B(0, .04, .26, .026, .11, .012)], steel:[R(.009, .1, 0, .046, -.35), R(.014, .035, 0, .046, -.4), ...[.011, -.011].map(x => R(.0045, .2, x, .064, .16)), ...rail(-.04, .2, .08), ...[0,1,2,3].flatMap(i => [B(.0205, .046, -.19 - i * .034, .004, .008, .02), B(-.0205, .046, -.19 - i * .034, .004, .008, .02)]), trig(-.02), B(.0185, .056, -.055, .003, .018, .05), ...screws([[.03, .03], [.03, -.13]], .0195)],
    bolt:{steel:[[tube(.005, .005, .03, 8), -.028, .066, -.13, 0, 0, Math.PI / 2], B(-.016, .066, -.13, .008, .01, .02)]}, mag:{steel:[S([[-.017,.02],[.017,.02],[.02,-.09],[.034,-.185],[.002,-.19],[-.013,-.09]], .021, 0, 0, -.1, .003), ...[0,1,2].map(i => B(0, -.05 - i * .035, -.105 - i * .006, .0225, .004, .024))]}, dot:r.dot, tip:[0, .046, -.43], sight:.107, way:'mag' }; },
  shotgun: () => ({ steel:[R(.0125, .52, 0, .062, -.46), R(.0125, .43, 0, .034, -.4), R(.0148, .022, 0, .034, -.625), B(0, .048, -.62, .012, .035, .014), B(0, .078, -.7, .005, .01, .008), B(.0195, .05, -.08, .003, .022, .075), ...rail(-.09, .12, .081), trig(-.03), guard(-.012), ...screws([[.02, .0], [.02, -.13]], .0172), ...[0,1,2,3].map(i => [tube(.0098, .0098, .058, 12), -.029, .05, -.02 - i * .024, 0, 0, 0])], paint:[S([[-.09,.005],[.14,.005],[.15,.075],[-.06,.078],[-.1,.05]], .034, 0, 0, -.06, .005), S([[.03,-.02],[.0,.045],[-.1,.04],[-.37,.012],[-.375,-.115],[-.35,-.118],[-.1,-.02],[-.05,-.065],[-.015,-.06]], .034, 0, 0, .06, .01)], poly:[B(0, -.05, .445, .034, .13, .016), B(-.021, .05, -.055, .006, .03, .11)],
    bolt:{paint:[S([[-.08,-.022],[.09,-.022],[.1,.0],[.09,.02],[-.08,.02]], .042, 0, .032, -.38, .009)], poly:[0,1,2,3,4,5].map(i => B(0, .03, -.44 + i * .022, .044, .036, .005))}, tip:[0, .062, -.75], sight:.088, way:'shells', pump:1 }),
  rifle: () => { const r = reflex(.09, -.07); return { steel:[R(.0085, .22, 0, .05, -.55), R(.013, .05, 0, .05, -.67), R(.0105, .016, 0, .05, -.7), ...[0,1,2].map(i => B(0, .05, -.655 - i * .014, .028, .008, .005)), ...rail(-.21, .46, .085), B(0, .1, -.43, .006, .03, .012), B(.0175, .05, -.07, .003, .02, .055), trig(-.012), R(.0125, .1, 0, .05, .1), ...screws([[.03, .03], [.03, -.15], [.062, .0]], .0165), ...[0,1,2,3,4].flatMap(i => [-1, 1].map(s => B(s * .0215, .052, -.23 - i * .042, .003, .012, .026)))], paint:[S([[-.12,.012],[.12,.012],[.12,.078],[-.12,.078]], .032, 0, 0, -.06, .004), S([[-.13,-.026],[.13,-.026],[.135,.0],[.13,.028],[-.13,.028]], .042, 0, .05, -.31, .009), S([[-.05,.072],[-.2,.07],[-.215,-.045],[-.185,-.05],[-.15,.0],[-.07,.02],[-.05,.03]], .032, 0, 0, .1, .007)], poly:[...r.poly, grip(.03), guard(.004), B(0, .01, .315, .034, .12, .014), S([[.02,.0],[-.008,.0],[-.022,-.07],[.004,-.074]], .022, 0, .022, -.33)],
    bolt:{steel:[B(.0, .072, .065, .034, .01, .018), B(.018, .055, .0, .008, .01, .02)]}, mag:{poly:[S([[-.028,.02],[.028,.02],[.034,-.06],[.054,-.135],[-.002,-.145],[-.022,-.06]], .022, 0, 0, -.1, .004), ...[0,1,2,3].map(i => B(0, -.04 - i * .022, -.108 - i * .005, .0235, .005, .05))]}, dot:r.dot, tip:[0, .05, -.72], sight:.113, way:'mag' }; },
  sniper: () => ({ steel:[R(.0115, .5, 0, .05, -.55), R(.017, .07, 0, .05, -.82), ...[0,1,2].map(i => B(0, .05, -.8 - i * .018, .037, .012, .007)), R(.0165, .2, 0, .118, -.05, 20), R(.025, .06, 0, .118, -.18, 22), R(.022, .045, 0, .118, .07, 22), [tube(.009, .009, .045, 12), 0, .118, -.04, 0, 0, Math.PI / 2], [tube(.009, .009, .024, 12), 0, .14, -.04], ...[-.09, .03].map(z => B(0, .095, z, .022, .026, .014)), ...rail(-.04, .22, .081), trig(-.014), ...[-1, 1].map(s => [tube(.005, .006, .2, 7), s * .022, .022, -.5, Math.PI / 2 - .06])], paint:[S([[-.14,.0],[.16,.004],[.4,.018],[.4,.045],[.16,.07],[-.14,.075]], .038, 0, 0, -.04, .008), S([[.02,.02],[.02,.062],[-.1,.058],[-.3,.075],[-.34,.07],[-.345,-.05],[-.3,-.06],[-.12,.0],[-.03,-.0]], .036, 0, 0, .08, .009)], poly:[grip(.035, .1), guard(.002), B(0, .012, .435, .036, .12, .016), S([[.05,.0],[-.07,.0],[-.075,.018],[.05,.018]], .034, 0, .072, .21, .005)],
    bolt:{steel:[R(.0095, .1, 0, .062, .06), [tube(.0042, .0042, .05, 8), .03, .048, .085, 0, 0, 1.1], [new T.SphereGeometry(.009, 10, 8), .053, .036, .085]]}, mag:{steel:[S([[-.03,.01],[.03,.01],[.032,-.05],[-.026,-.055]], .024, 0, 0, -.1, .003)]}, tip:[0, .05, -.87], sight:.118, way:'mag', scope:1 })
};
const HOLD = {pistol:{hand:[0, -.008, .02, 0], left:[-.012, -.03, .02, .1, .35, -.1], hip:[.13, -.15, -.36], ads:-.33}, revolver:{hand:[0, -.008, .02, 0], left:[-.012, -.03, .02, .1, .35, -.1], hip:[.13, -.155, -.37], ads:-.35}, smg:{hand:[0, -.03, .036, .2], left:[-.004, -.012, -.232, .3, 0, -.15], hip:[.135, -.165, -.33], ads:-.27}, shotgun:{hand:[0, -.02, .05, .25], left:[-.004, .012, -.37, .42, -.1, -.45], hip:[.14, -.17, -.33], ads:-.28}, rifle:{hand:[0, -.03, .038, .2], left:[-.004, .03, -.3, .42, -.1, -.45], hip:[.135, -.17, -.33], ads:-.27}, sniper:{hand:[0, -.035, .042, .2], left:[-.004, .022, -.3, .42, -.1, -.45], hip:[.14, -.175, -.33], ads:-.2}};
const guns = {};
for (const d of KIT.GUNS) {
  const m = MODELS[d.id](), g = new T.Group(), paint = dress(std({color:'#ffffff', roughness:.45, metalness:.35, envMap:env, envMapIntensity:1.1, bumpMap:gritB, bumpScale:.25}), true), mats = {paint, steel:M.steel, poly:M.poly, wood:M.wood}, fill = (o, set) => { for (const k in mats) if (set?.[k]?.length) o.add(new T.Mesh(join(set[k]), mats[k])); };
  fill(g, m); for (const k of ['bolt', 'mag']) if (m[k]) { const o = new T.Group(); o.name = k; fill(o, m[k]); g.add(o); }
  if (m.dot) { const dot = new T.Mesh(new T.CircleGeometry(.0012, 10), new T.MeshBasicMaterial({color:'#ff3b2a', depthTest:false, transparent:true, fog:false})); dot.position.set(0, m.dot[0], m.dot[1] - .05); dot.renderOrder = 5; dot.name = 'dot'; g.add(dot); const l = new T.Mesh(new T.PlaneGeometry(.034, .042), new T.MeshBasicMaterial({color:'#86b6c4', transparent:true, opacity:.13, depthWrite:false})); l.position.set(0, m.dot[0], m.dot[1]); g.add(l); }
  guns[d.id] = {...m, ...HOLD[d.id], id:d.id, g, paint, long:d.kind === 'main'};
  guns[d.id].skin = id => { const s = KIT.SKINS.find(x => x.id === id) || KIT.SKINS[0], base = {pistol:'#33383b', revolver:'#7f888c', smg:'#3b4338', shotgun:'#7a4a28', rifle:'#4d5140', sniper:'#575a48'}[d.id]; paint.fill('A', s.pattern < 0 ? [0, base] : [s.pattern, ...s.colors, s.size]); paint.metalness = s.metal ? .78 : s.pattern < 0 && d.id === 'revolver' ? .9 : .35; paint.roughness = s.metal ? .22 : s.pattern === 4 ? .28 : .45; paint.envMapIntensity = s.metal ? 4.5 : 1.1; };
}

/* ---------- People: the models and paint live in soldiers.js ---------- */
const V = (x, y, z) => new T.Vector3(x, y, z), cache = {}, lazy = (k, f) => cache[k] ||= f(), tint = {}, plain = (c, o = {}) => tint[c + JSON.stringify(o)] ||= std({color:c, roughness:.8, bumpMap:gritB, bumpScale:.8, envMap:env, envMapIntensity:.4, ...o}), folk = buildSoldiers({T, std, env, GLSL, time, aniso});
const dome = (x, y, z) => new T.SphereGeometry(1, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2).scale(x, y, z), ring = (r, t, sx = 1, sz = 1) => new T.TorusGeometry(r, t, 10, 30).rotateX(Math.PI / 2).scale(sx, 1, sz), Y = .195;
const hatParts = {
  none: () => [], cap: () => [['#4a4a38', [dome(.095, .108, .114), 0, Y + .022, -.02], [ring(.095, .006, 1, 1.19), 0, Y + .026, -.02], [tube(.007, .007, .006), 0, Y + .131, -.02], [tube(1, 1, .007, 26).scale(.07, 1, .078), 0, Y + .03, .105, .2]], ['#17191a', [box(.05, .03, .004), 0, Y + .066, .083, -.3], ...[-1, 1].map(s => [tube(.034, .034, .03, 20), s * .098, Y - .02, -.014, 0, 0, Math.PI / 2])]],
  beanie: () => [['#2f3a35', [dome(.098, .124, .116), 0, Y + .012, -.02], ...[0, 1, 2, 3].map(i => [ring(.0975, .0075, 1, 1.18), 0, Y + .016 + i * .011, -.02])]],
  santa: () => [['#b3161b', [dome(.098, .115, .115), 0, Y + .028, -.02], [new T.ConeGeometry(.07, .15, 20), -.03, Y + .165, -.03, -.25, 0, .42], [tube(.02, .036, .09), -.1, Y + .205, -.055, -.3, 0, 1.35]], ['#f1efe9', [ring(.099, .019, 1, 1.17), 0, Y + .034, -.02], [new T.IcosahedronGeometry(.03, 2), -.148, Y + .185, -.07]]],
  beret: () => [['#6b1a1c', [new T.SphereGeometry(1, 26, 16).scale(.112, .034, .116).rotateZ(.32), .018, Y + .078, -.022], [ring(.093, .008, 1, 1.17), 0, Y + .05, -.02, 0, 0, .08]], ['#d3a93c', [tube(.013, .013, .006, 6), -.05, Y + .078, .083, Math.PI / 2, 0, .5]]],
  boonie: () => [['#6a6146', [tube(.078, .097, .085, 28).scale(1, 1, 1.18), 0, Y + .086, -.02], [tube(.165, .172, .006, 40).scale(1, 1, 1.05), 0, Y + .044, -.012, .05], [dome(.078, .016, .092), 0, Y + .127, -.02]], ['#3b3526', [tube(.0985, .0985, .02, 28).scale(1, 1, 1.18), 0, Y + .058, -.02]]],
  gas: () => [['#1d2224', [new T.SphereGeometry(1, 28, 20).scale(.07, .082, .066), 0, Y - .032, .046], [tube(.024, .028, .04, 18), 0, Y - .07, .112, Math.PI / 2 - .3], ...[-1, 1].map(s => [tube(.032, .032, .035, 20), s * .062, Y - .078, .084, Math.PI / 2, 0, -s * .75]), ...[-.03, .035].map(y => [ring(.083, .005, 1, 1.2), 0, Y + y, -.012, y * 4])], ['#56614f', ...[-1, 1].map(s => [tube(.028, .028, .012, 20), s * .074, Y - .078, .1, Math.PI / 2, 0, -s * .75])], ['lens', ...[-1, 1].map(s => [new T.SphereGeometry(1, 18, 12).scale(.025, .023, .012), s * .032, Y - .006, .1, 0, s * .28])]],
  crown: () => [['gold', [tube(.095, .093, .035, 30).scale(1, 1, 1.17), 0, Y + .068, -.018], ...Array.from({length:10}, (_, i) => { const a = i * .628; return [new T.ConeGeometry(.018, .055, 4), Math.sin(a) * .093, Y + .108, -.018 + Math.cos(a) * .11]; })], ['#b3161b', ...Array.from({length:5}, (_, i) => { const a = i * 1.257; return [new T.IcosahedronGeometry(.011, 1), Math.sin(a) * .096, Y + .068, -.018 + Math.cos(a) * .113]; })]]
};
const special = {lens:() => plain('#0e2430', {roughness:.08, metalness:.6, envMapIntensity:3, bumpScale:0}), gold:() => plain('#f0b429', {roughness:.22, metalness:.8, envMapIntensity:4, bumpScale:.2})};
const hat = id => lazy('hat' + id, () => hatParts[id]().map(([c, ...p]) => ({g:join(p), m:special[c] ? special[c]() : plain(c)})));
const find = (l, v) => typeof v === 'object' ? v : l.find(x => x.id === v) || l[0], bare = new T.BufferGeometry();
function dressHero(h, look, low = 0) {           // look = {char, outfit, hat} or full objects; low = 0 your own character, 1 crowd, 2 squad mate
  const c = find(KIT.CHARS, look.char), o = find(KIT.OUTFITS, look.outfit), want = c.model || SOLDIERS.MODEL[c.id] || SOLDIERS.FOE, id = folk.has(want) ? want : SOLDIERS.FOE; h.look = look;
  if (id !== want) SOLDIERS.load(want).then(() => { if (h.look === look) dressHero(h, look, low); }, () => {});   // shows a stand-in until the real one has arrived
  const hatId = look.hat === 'helmet' || look.hat in hatParts ? look.hat : 'none', own = hatId === 'helmet' || hatId === 'cap' && id === 'young', level = [0, 2, 1][low], S = folk.shape(id)[level], from = id === 'young' && hatId === 'helmet' ? SOLDIERS.FOE : id;
  const one = own && from === id && low; h.mesh.geometry = one ? S.both : S.core; h.mesh.material = folk.material(id, o, c.mask, own || ['none', 'gas', 'crown'].includes(hatId) ? 9 : HIDE[id] || 1.733); h.helm.visible = own && !one; h.helm.geometry = own && !one ? folk.shape(from)[level].helm : bare; h.helm.material = own && !one ? folk.material(from, o, c.mask) : h.mesh.material; h.helm.castShadow = !low;
  h.extra?.forEach(x => x.parent.remove(x)); h.extra = []; const put = (g, m, b, shadow = true) => { const x = new T.Mesh(g, m); x.castShadow = shadow; x.receiveShadow = true; h.B[b].add(x); h.extra.push(x); return x; };
  if (!own) for (const p of hat(hatId)) { const x = put(p.g, p.m, 'head'), f = FIT[id] || FIT.m; x.scale.set(f[0], f[0], f[1]); x.position.set(0, hatId === 'gas' ? f[2] * .2 : f[2], f[3]); }
  if (look.band) { const b = put(lazy('band', () => new T.CylinderGeometry(.076, .071, .055, 18, 1, true)), plain(look.band, {side:T.DoubleSide}), 'armL'); b.position.set(.075, -.085, 0); b.rotation.z = .7; }
  h.root.scale.setScalar({m:1, f:.955, h:1.03}[c.body] || 1); h.char = c;
}
const HIDE = {f01:1.722, f02:1.722}, FIT = {young:[1.08, 1.1, -.012, .004], m:[1.03, 1.05, -.021, .006], f01:[1.06, 1.12, -.024, -.002], f02:[1.07, 1.12, -.02, -.002]};   // how headgear sits on each head: width, depth, up, forward
return {guns, dressHero, dress, time, folk};
}
