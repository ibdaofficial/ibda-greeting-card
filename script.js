const TEMPLATE_URL = "assets/ibda-grand-launch-template.png";
const canvas = document.getElementById("cardCanvas");
const ctx = canvas.getContext("2d");
const photoInput = document.getElementById("photoInput");
const nameInput = document.getElementById("fullName");
const designationInput = document.getElementById("designation");
const organizationInput = document.getElementById("organization");
const zoomInput = document.getElementById("zoom");
const xInput = document.getElementById("photoX");
const yInput = document.getElementById("photoY");
const photoControls = document.getElementById("photoControls");
const errorMessage = document.getElementById("errorMessage");

const template = new Image();
let uploadedPhoto = null;
let photoUrl = null;
let renderReady = false;

const W = canvas.width, H = canvas.height;

// Editable areas are aligned to the approved concept template.
// Fine-tune these coordinates after checking the first real device preview.
const PHOTO = { x: 610, y: 120, w: 490, h: 725 };
const NAME_AREA = { x: 238, y: 842, w: 390, h: 104 };

function roundedRectPath(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r);
  c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r);
  c.arcTo(x,y,x+w,y,r); c.closePath();
}
function drawCoverImage(img, x, y, w, h, zoom=1, offsetX=0, offsetY=0) {
  const scale = Math.max(w/img.width, h/img.height) * zoom;
  const dw = img.width*scale, dh = img.height*scale;
  const extraX = (dw-w)/2, extraY = (dh-h)/2;
  const dx = x + (w-dw)/2 + (offsetX/100)*extraX;
  const dy = y + (h-dh)/2 + (offsetY/100)*extraY;
  ctx.drawImage(img, dx, dy, dw, dh);
}
function drawPhoto() {
  if (!uploadedPhoto) return;
  const inset = 12;
  const p = {x:PHOTO.x+inset,y:PHOTO.y+inset,w:PHOTO.w-inset*2,h:PHOTO.h-inset*2};
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(p.x+p.w/2,p.y+p.h/2,p.w/2,p.h/2,0,0,Math.PI*2);
  ctx.clip();
  drawCoverImage(uploadedPhoto,p.x,p.y,p.w,p.h,Number(zoomInput.value),Number(xInput.value),Number(yInput.value));
  ctx.restore();
  ctx.save();
  ctx.strokeStyle="#ffffff";
  ctx.lineWidth=7;
  ctx.beginPath();
  ctx.ellipse(PHOTO.x+PHOTO.w/2,PHOTO.y+PHOTO.h/2,PHOTO.w/2-4,PHOTO.h/2-4,0,0,Math.PI*2);
  ctx.stroke();
  ctx.restore();
}
function fitText(text, maxWidth, startSize, minSize=20, weight=700) {
  let size=startSize;
  ctx.font=`${weight} ${size}px "Hind Siliguri","Noto Sans Bengali",sans-serif`;
  while(ctx.measureText(text).width>maxWidth && size>minSize){
    size-=1; ctx.font=`${weight} ${size}px "Hind Siliguri","Noto Sans Bengali",sans-serif`;
  }
  return size;
}

function drawGreetingMessage() {
  // Cover the old sample paragraph baked into the PNG and print the approved wording.
  const area = { x: 76, y: 558, w: 548, h: 246 };
  ctx.save();
  const bg = ctx.createLinearGradient(area.x, area.y, area.x + area.w, area.y + area.h);
  bg.addColorStop(0, "rgba(244,249,255,0.985)");
  bg.addColorStop(1, "rgba(232,244,255,0.985)");
  roundedRectPath(ctx, area.x, area.y, area.w, area.h, 16);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 2;
  ctx.stroke();

  const message = "জ্ঞানভিত্তিক ও দক্ষ প্রজন্ম বিনির্মাণে এই উদ্যোগ হয়ে উঠুক এক অনন্য অনুঘটক। আধুনিক শিক্ষার প্রসারে IBDA-এর অগ্রযাত্রা হোক সাফল্যমণ্ডিত।";
  const fontFamily = '"Hind Siliguri","Noto Sans Bengali",sans-serif';
  let fontSize = 29;
  const maxWidth = area.w - 48;
  let lines = [];
  while (fontSize >= 23) {
    ctx.font = `600 ${fontSize}px ${fontFamily}`;
    lines = [];
    let line = "";
    for (const word of message.split(/\s+/)) {
      const test = line ? line + " " + word : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else line = test;
    }
    if (line) lines.push(line);
    if (lines.length <= 5) break;
    fontSize -= 1;
  }
  ctx.font = `600 ${fontSize}px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#082d75";
  const lineHeight = fontSize * 1.35;
  const totalHeight = lines.length * lineHeight;
  let y = area.y + (area.h - totalHeight) / 2 + lineHeight / 2;
  for (const line of lines) {
    ctx.fillText(line, area.x + area.w / 2, y, maxWidth);
    y += lineHeight;
  }
  ctx.restore();
}

function drawPersonalDetails() {
  const name=(nameInput.value||"আপনার নাম").trim();
  const designation=(designationInput.value||"আপনার পদবি").trim();
  const organization=(organizationInput.value||"").trim();

  // A subtle navy overlay hides the sample placeholder text while retaining the nameplate.
  ctx.save();
  ctx.fillStyle="#082d75";
  roundedRectPath(ctx,NAME_AREA.x,NAME_AREA.y,NAME_AREA.w,NAME_AREA.h,5);
  ctx.fill();

  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.fillStyle="#ffffff";
  const nameSize=fitText(name,NAME_AREA.w-18,39,22,700);
  ctx.font=`700 ${nameSize}px "Hind Siliguri","Noto Sans Bengali",sans-serif`;
  ctx.fillText(name,NAME_AREA.x+NAME_AREA.w/2,NAME_AREA.y+27,NAME_AREA.w-18);

  let secondLine=designation;
  if(organization) secondLine += " • " + organization;
  const subSize=fitText(secondLine,NAME_AREA.w-18,25,15,600);
  ctx.font=`600 ${subSize}px "Hind Siliguri","Noto Sans Bengali",sans-serif`;
  ctx.fillText(secondLine,NAME_AREA.x+NAME_AREA.w/2,NAME_AREA.y+66,NAME_AREA.w-18);
  ctx.restore();
}
function render() {
  if(!template.complete || !template.naturalWidth) return;
  ctx.clearRect(0,0,W,H);
  ctx.drawImage(template,0,0,W,H);
  drawGreetingMessage();
  drawPhoto();
  drawPersonalDetails();
  renderReady=true;
}
function setError(msg){errorMessage.textContent=msg||"";}

template.onload=async()=>{
  try { if(document.fonts?.ready) await document.fonts.ready; } catch(e){}
  render();
};
template.onerror=()=>setError("Template image load হয়নি। assets ফোল্ডারে template image আছে কি না দেখুন।");
template.src=TEMPLATE_URL;

photoInput.addEventListener("change",e=>{
  const file=e.target.files?.[0];
  if(!file) return;
  if(!["image/jpeg","image/png","image/webp"].includes(file.type)){
    setError("অনুগ্রহ করে JPG, PNG অথবা WebP ছবি নির্বাচন করুন।"); return;
  }
  if(file.size>10*1024*1024){
    setError("ছবির সাইজ ১০ MB-এর কম রাখুন।"); return;
  }
  if(photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl=URL.createObjectURL(file);
  const img=new Image();
  img.onload=()=>{uploadedPhoto=img;photoControls.hidden=false;setError("");render();};
  img.onerror=()=>setError("ছবিটি খোলা যাচ্ছে না। অন্য ছবি নির্বাচন করুন।");
  img.src=photoUrl;
});
[nameInput,designationInput,organizationInput,zoomInput,xInput,yInput].forEach(el=>{
  el.addEventListener("input",()=>{
    document.getElementById("zoomValue").textContent=Number(zoomInput.value).toFixed(1)+"×";
    render();
  });
});
document.getElementById("resetCrop").addEventListener("click",()=>{
  zoomInput.value=1;xInput.value=0;yInput.value=0;render();
});
document.getElementById("resetAll").addEventListener("click",()=>{
  nameInput.value="";designationInput.value="";organizationInput.value="";
  photoInput.value="";uploadedPhoto=null;photoControls.hidden=true;
  zoomInput.value=1;xInput.value=0;yInput.value=0;
  if(photoUrl){URL.revokeObjectURL(photoUrl);photoUrl=null;}
  setError("");render();
});
document.getElementById("downloadBtn").addEventListener("click",async()=>{
  if(!uploadedPhoto){setError("প্রথমে আপনার ছবি Upload করুন।");return;}
  if(!nameInput.value.trim()){setError("আপনার নাম লিখুন।");nameInput.focus();return;}
  try{
    if(document.fonts?.ready) await document.fonts.ready;
    render();
    canvas.toBlob(blob=>{
      if(!blob){setError("কার্ড তৈরি করা যায়নি। আবার চেষ্টা করুন।");return;}
      const url=URL.createObjectURL(blob);
      const a=document.createElement("a");
      a.href=url;a.download="IBDA-Greeting-Card.png";
      document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1500);
      setError("");
    },"image/png");
  }catch(err){setError("Download করা যায়নি। আবার চেষ্টা করুন।");}
});
