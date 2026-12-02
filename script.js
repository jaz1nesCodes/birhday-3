const PARTICLE_COUNT = 16000;
        function getCloudPositions() {
            const pos = new Float32Array(PARTICLE_COUNT * 3);
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                pos[i * 3] = (Math.random() - 0.5) * 15;
                pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
                pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
            }
            return pos;
        }

        function getHeartPositions() {
            const pos = new Float32Array(PARTICLE_COUNT * 3);
            // Sample a filled, rounded heart volume, not just its outline.
            for (let i=0;i<PARTICLE_COUNT;i++) {
                const t=Math.random()*Math.PI*2;
                const r=Math.sqrt(Math.random());
                const x=16*Math.sin(t)**3;
                const y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
                const depth=2.1*Math.sqrt(1-r*r);
                pos.set([x*r*.29,(y*r+2)*.29,(Math.random()*2-1)*depth],i*3);
            }
            return pos;
        }

        function getUranusPositions() {
            const pos = new Float32Array(PARTICLE_COUNT * 3);
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                if (i < PARTICLE_COUNT * 0.45) {
                    const u = Math.random() * Math.PI * 2;
                    const v = Math.random() * Math.PI;
                    const r = 2.5;
                    pos[i * 3] = r * Math.sin(v) * Math.cos(u);
                    pos[i * 3 + 1] = r * Math.sin(v) * Math.sin(u);
                    pos[i * 3 + 2] = r * Math.cos(v);
                } else {
                    const theta = Math.random() * Math.PI * 2;
                    const r = 3.8 + Math.random() * 2.8;
                    pos[i * 3] = r * Math.cos(theta);
                    pos[i * 3 + 1] = (Math.random() - 0.5) * 0.25;
                    pos[i * 3 + 2] = r * Math.sin(theta);
                }
            }
            return pos;
        }

        function getTextPositions() {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = 600;
            canvas.height = 120;

            ctx.fillStyle = 'black';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';
            ctx.font = 'bold 50px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(window.PARTICLE_TEXT || 'YOU ARE A STAR', 300, 75);

            const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const validPixels = [];

            for (let y = 0; y < canvas.height; y += 2) {
                for (let x = 0; x < canvas.width; x += 2) {
                    const index = (y * canvas.width + x) * 4;
                    if (imgData.data[index] > 128) {
                        validPixels.push({
                            x: (x - canvas.width / 2) * 0.03,
                            y: -(y - canvas.height / 2) * 0.03
                        });
                    }
                }
            }

            const pos = new Float32Array(PARTICLE_COUNT * 3);
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                const pt = validPixels[i % validPixels.length];
                pos[i * 3] = pt.x + (Math.random() - 0.5) * 0.03;
                pos[i * 3 + 1] = pt.y + (Math.random() - 0.5) * 0.03;
                pos[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
            }
            return pos;
        }

    
        function getCloudColors() {
            const col = new Float32Array(PARTICLE_COUNT * 3);
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                col[i * 3] = 0.2 + Math.random() * 0.8;
                col[i * 3 + 1] = 0.2 + Math.random() * 0.8;
                col[i * 3 + 2] = 0.5 + Math.random() * 0.5;
            }
            return col;
        }

        function getHeartColors() {
            const col=new Float32Array(PARTICLE_COUNT*3);
            for(let i=0;i<PARTICLE_COUNT;i++) {
                const f=Math.random();
                col.set([.65+f*.35,.025+f*.16,.12+f*.36],i*3);
            }
            return col;
        }

        function getUranusColors() {
            const col = new Float32Array(PARTICLE_COUNT * 3);
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                if (i < PARTICLE_COUNT * 0.45) {
                    col[i * 3] = 0.35 + Math.random() * 0.15;
                    col[i * 3 + 1] = 0.85 + Math.random() * 0.15;
                    col[i * 3 + 2] = 0.9 + Math.random() * 0.1;
                } else {
                    col[i * 3] = 0.25 + Math.random() * 0.15;
                    col[i * 3 + 1] = 0.75 + Math.random() * 0.2;
                    col[i * 3 + 2] = 0.85 + Math.random() * 0.15;
                }
            }
            return col;
        }

        function getTextColor() {
            const col = new Float32Array(PARTICLE_COUNT * 3);
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                col[i * 3] = 0.0;
                col[i * 3 + 1] = 1.0;
                col[i * 3 + 2] = 0.8;
            }
            return col;
        }

const $=id=>document.getElementById(id), modes=['Galaxy','Heart','Saturn','Words','Solar system','Star cloud'];
let scene,camera,renderer,particles,geo,shape=0,scale=1,offset={x:0,y:0},holding=false,handPoint=null,stream=null,tracker=null,running=false,session=0,gesture=-1,frames=0,baseline=0,trail=null,trailIndex=0,pinchReleaseAt=-Infinity;
const colors=['#b9a2ff','#ff70b0','#81eaff','#b4fff1','#ffd08a','#c8baff'];
function galaxy(){let p=new Float32Array(PARTICLE_COUNT*3);for(let i=0;i<PARTICLE_COUNT;i++){let r=Math.sqrt(Math.random())*6.5,a=i%4*Math.PI/2+r*.85+(Math.random()-.5)*.6;p.set([Math.cos(a)*r,(Math.random()-.5)*(.25+r*.13),Math.sin(a)*r],i*3)}return p}
function solar(){let p=new Float32Array(PARTICLE_COUNT*3),c=new Float32Array(p.length);for(let i=0;i<PARTICLE_COUNT;i++){let j=i%10,w=WORLDS[j%9],a=Math.random()*6.283,z=Math.random()*2-1,r=Math.sqrt(1-z*z),o=w.orbit*.62,theta=j*2.4,sz=w.size*.85;let x=Math.cos(theta)*o,y=Math.sin(theta)*o*.62; if(j===9){let rr=1+Math.floor(Math.random()*8)*.65;p.set([Math.cos(a)*rr,Math.sin(a)*rr*.62,0],i*3);c.set([.23,.19,.4],i*3)}else{p.set([x+sz*r*Math.cos(a),y+sz*r*Math.sin(a),sz*z],i*3);let col=new THREE.Color(w.color);c.set([col.r,col.g,col.b],i*3)}}return [p,c]}
function tint(hex){let c=new THREE.Color(hex),a=new Float32Array(PARTICLE_COUNT*3);for(let i=0;i<PARTICLE_COUNT;i++){let f=.45+Math.random()*.55;a.set([c.r*f,c.g*f,c.b*f],i*3)}return a}
let shapes,palettes;
function select(i){shape=i;$('mode').textContent=modes[i];document.querySelectorAll('#modes button').forEach((b,j)=>b.classList.toggle('active',i===j));}
select(0);
function init(){scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(52,1,.1,100);renderer=new THREE.WebGLRenderer({alpha:true,antialias:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));$('space').append(renderer.domElement);let sol=solar();shapes=[galaxy(),getHeartPositions(),getUranusPositions(),getTextPositions(),sol[0],getCloudPositions()];palettes=[tint(colors[0]),getHeartColors(),getUranusColors(),getTextColor(),sol[1],getCloudColors()];geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(shapes[5].slice(),3));geo.setAttribute('color',new THREE.BufferAttribute(palettes[0].slice(),3));let cv=document.createElement('canvas');cv.width=cv.height=64;let ctx=cv.getContext('2d'),g=ctx.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'white');g.addColorStop(.18,'rgba(255,255,255,.95)');g.addColorStop(.45,'rgba(255,255,255,.3)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);let tex=new THREE.CanvasTexture(cv);particles=new THREE.Points(geo,new THREE.PointsMaterial({size:.13,map:tex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(particles);let tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(180*3).fill(999),3));trail=new THREE.Points(tg,new THREE.PointsMaterial({size:.15,map:tex,color:0xe0c4ff,transparent:true,opacity:.65,depthWrite:false,blending:THREE.AdditiveBlending}));trail.frustumCulled=false;scene.add(trail);resize();animate()}
function resize(){if(!renderer)return;camera.aspect=innerWidth/innerHeight;camera.position.z=Math.max(17,15/camera.aspect);camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)}addEventListener('resize',resize);
function world(p){let h=2*camera.position.z*Math.tan(camera.fov*Math.PI/360);return {x:(p.x-.5)*h*camera.aspect,y:(.5-p.y)*h}}
function animate(){requestAnimationFrame(animate);let p=geo.attributes.position.array,c=geo.attributes.color.array,t=shapes[shape],k=palettes[shape];const time=performance.now()/1000;const beat=shape===1?1+.09*Math.pow(Math.max(0,Math.sin(time*5)),5)+.045*Math.pow(Math.max(0,Math.sin(time*5-1.1)),9):1;for(let i=0;i<p.length;i++){p[i]+=(t[i]*beat-p[i])*.075;c[i]+=(k[i]-c[i])*.065}geo.attributes.position.needsUpdate=geo.attributes.color.needsUpdate=true;let pt=handPoint;if(pt){let w=world(pt);if(holding){offset.x=w.x;offset.y=w.y}let a=trail.geometry.attributes.position;for(let j=0;j<3;j++){a.setXYZ(trailIndex++%180,w.x+(Math.random()-.5)*.5,w.y+(Math.random()-.5)*.5,0)}a.needsUpdate=true}if(!holding){offset.x*=.95;offset.y*=.95}particles.position.x+=(offset.x-particles.position.x)*.15;particles.position.y+=(offset.y-particles.position.y)*.15;particles.scale.lerp(new THREE.Vector3(scale,scale,scale),.1);particles.rotation.x+=((shape===0?.95:shape===2?.35:0)-particles.rotation.x)*.06;if(shape===0||shape===2||shape===5)particles.rotation.y+=.004;else particles.rotation.y+=((shape===1?Math.sin(time*.85)*.42:0)-particles.rotation.y)*.09;particles.material.size+=( (shape===1?.19:.13)-particles.material.size)*.08;renderer.render(scene,camera)}
try{init()}catch(e){$('status').textContent='3D unavailable. Messages are still accessible.';console.error(e)}
let handScale=1;
function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)}function results(r){if(!running)return;let hs=r.multiHandLandmarks||[];if(!hs.length){if(holding)pinchReleaseAt=performance.now();handPoint=null;holding=false;baseline=0;frames=0;gesture=-1;$('cursor').hidden=true;return}let h=hs[0],size=dist(h[0],h[9])||.1;handPoint={x:1-h[8].x,y:h[8].y};$('cursor').hidden=false;$('cursor').style.left=handPoint.x*100+'%';$('cursor').style.top=handPoint.y*100+'%';let pinch=dist(h[4],h[8])/size;const wasHolding=holding;holding=holding?pinch<.42:pinch<.32;if(holding||wasHolding){gesture=-1;frames=0;if(!holding)pinchReleaseAt=performance.now();}if(hs.length===2){const d=Math.hypot(h[9].x-hs[1][9].x,h[9].y-hs[1][9].y);holding=false;gesture=-1;frames=0;pinchReleaseAt=performance.now();if(!baseline){baseline=Math.max(.04,d);handScale=scale}const target=Math.max(.35,Math.min(3,handScale*Math.pow(Math.max(.04,d)/baseline,1.25)));scale+=(target-scale)*.35;$('status').textContent='Two hands: spread to zoom in, bring together to zoom out · '+Math.round(scale*100)+'%';return}if(baseline){baseline=0;$('status').textContent='Zoom retained: '+Math.round(scale*100)+'%';}if(holding||performance.now()-pinchReleaseAt<650)return;let f=[8,12,16,20].map(i=>dist(h[i],h[0])>dist(h[i-2],h[0])*1.15);let g=f.every(Boolean)?0:f[0]&&f[1]&&f[2]&&!f[3]?4:!f[0]&&!f[1]&&!f[2]&&f[3]?5:f.every(x=>!x)?1:f[0]&&!f[1]&&!f[2]&&!f[3]?2:f[0]&&f[1]&&!f[2]&&!f[3]?3:-1;if(g===gesture)frames++;else{gesture=g;frames=0}if(g>=0&&frames===(g===2?12:8))select(g)}
async function stop(){running=false;session++;stream?.getTracks().forEach(t=>t.stop());stream=null;$('video').srcObject=null;$('preview').hidden=true;$('cursor').hidden=true;handPoint=null;holding=false;baseline=0;frames=0;gesture=-1;$('status').textContent='Enable camera to control the stars.';$('cam').textContent='✋ Enable camera'}
$('cam').onclick=async()=>{if(running||stream){stop();return}let token=++session;try{if(!window.Hands||!navigator.mediaDevices)throw Error('Camera unavailable');$('cam').disabled=true;stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:480},height:{ideal:360}}});$('video').srcObject=stream;await $('video').play();if(!tracker){tracker=new Hands({locateFile:f=>'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/'+f});tracker.setOptions({maxNumHands:2,modelComplexity:0,minDetectionConfidence:.6,minTrackingConfidence:.6});tracker.onResults(results)}running=true;$('preview').hidden=false;$('cam').textContent='✋ Stop camera';$('status').textContent='Camera active. Show your hand.';async function loop(){if(!running||token!==session)return;try{await tracker.send({image:$('video')})}catch(e){stop();$('status').textContent='Tracking unavailable. Restart the camera.';return}setTimeout(loop,45)}loop()}catch(e){stop();$('status').textContent='Camera unavailable. Allow camera access and use HTTPS or localhost.'}finally{$('cam').disabled=false}};addEventListener('pagehide',stop);
let dialog=$('dialog');function message(w){$('title').textContent=w.name;$('message').textContent=w.message}WORLDS.concat([{name:'Secret',message:SECRET_MESSAGE}]).forEach(w=>{let b=document.createElement('button');b.textContent=w.name;b.onclick=()=>message(w);$('cards').append(b)});message(WORLDS[0]);$('letters').onclick=()=>dialog.showModal();$('close').onclick=()=>dialog.close();$('immersive').onclick=()=>document.body.classList.toggle('immersive');let audio,osc=[];$('music').onclick=async()=>{if(audio){await audio.close();audio=null;osc=[];$('music').textContent='♫ Sound off';return}try{audio=new (window.AudioContext||window.webkitAudioContext)();await audio.resume();let gain=audio.createGain();gain.gain.value=.025;gain.connect(audio.destination);[130.81,196,261.63].forEach(f=>{let o=audio.createOscillator();o.frequency.value=f;o.connect(gain);o.start();osc.push(o)});$('music').textContent='♫ Sound on'}catch(e){$('status').textContent='Sound unavailable'}};
