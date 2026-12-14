// @ts-nocheck
// Text belongs to native Text views, never to Canvas baselines or clipping boxes.
const ROW=36,TOP=17,MIDDLE=13,BOTTOM=3,GRAPH_HEIGHT=26;
// The row is a measured four-column grid. The 26 pt icon is centered in the
// first column while the wider identity column has room for the name /
// code-date pair. The graph and quote columns are independent, so no text can
// enter the neighboring visual region.
const COLUMN=146,COLUMN_GAP=12,COL_GAP=2,COL1=28,COL2=44,COL3=32,COL4=36;
const COL1_X=0,COL2_X=COL1+COL_GAP,COL3_X=COL2_X+COL2+COL_GAP,COL4_X=COL3_X+COL3+COL_GAP;
// The name is a single native Text view. Its full identity column is the
// truncation box; no status indicator reserves space beside the name.
const NAME_TEXT_MAX=COL2;
const ICON=26,ICON_TOP=(ROW-ICON)/2,ICON_LEFT=(COL1-ICON)/2;
// Every quote uses the same capsule, independent of the price's text width.
export const PRICE_CAPSULE=Object.freeze({width:COL4,height:ICON/2,top:ICON_TOP,inset:2});
const BLOCK_TOP=0,BLOCK_HEIGHT=ROW,BLOCK_CENTER=BLOCK_TOP+BLOCK_HEIGHT/2;
const NAME_TOP=ICON_TOP,NAME_HEIGHT=ICON/2,META_TOP=ICON_TOP+ICON/2,META_HEIGHT=ICON/2,GRAPH_TOP=5,MONTH_TOP=31,LINE1_TOP=5,LINE2_TOP=ICON_TOP+ICON/2,LINE3_TOP=16.5;
export const GEOMETRY=Object.freeze({column:COLUMN,columnGap:COLUMN_GAP,row:ROW,gap:2/3,icon:ICON,iconTop:ICON_TOP,iconLeft:ICON_LEFT,iconColumn:COL1,col1:COL1,col1X:COL1_X,col2:COL2,col2X:COL2_X,col3:COL3,col3X:COL3_X,col4:COL4,col4X:COL4_X,colGap:COL_GAP,detail:COL3_X,blockWidth:COL3,blockTop:BLOCK_TOP,blockHeight:BLOCK_HEIGHT,blockCenter:BLOCK_CENTER,name:COL2,nameX:COL2_X,nameTop:NAME_TOP,nameHeight:NAME_HEIGHT,nameTextMax:NAME_TEXT_MAX,code:COL2,codeX:COL2_X,codeTop:META_TOP,codeHeight:META_HEIGHT,date:COL2,dateX:COL2_X,dateTop:META_TOP,dateHeight:META_HEIGHT,price:COL4,priceX:COL4_X,unit:COL4,unitX:COL4_X,timeX:COL2_X,time:COL2,graph:COL3,graphX:COL3_X,graphHeight:GRAPH_HEIGHT,percent:COL4,percentX:COL4_X,top:TOP,middle:MIDDLE,bottom:BOTTOM,line1Top:LINE1_TOP,line2Top:LINE2_TOP,graphTop:GRAPH_TOP,monthTop:MONTH_TOP,line3Top:LINE3_TOP});
// Common compact ink envelope for price + change, including their gap.
const QUOTE_INK=21.5,COMPACT_STROKE=.65;
// lineCoordinates insets the path by .75 pt at each end. Leave room for
// that padding but align the painted stroke, not the Canvas, to the icon.
const CHART_PAD=.75-COMPACT_STROKE/2;
const IDENTITY_X=10.5+QUOTE_INK/2+4,IDENTITY_WIDTH=78-1-IDENTITY_X;
export const COMPACT=Object.freeze({icon:QUOTE_INK,iconLeft:10.5-QUOTE_INK/2,iconTop:BLOCK_CENTER-QUOTE_INK/2,
  graphHeight:QUOTE_INK+2*CHART_PAD,graphTop:BLOCK_CENTER-QUOTE_INK/2-CHART_PAD,nameX:IDENTITY_X,name:IDENTITY_WIDTH,nameTop:5,nameHeight:13,dateX:IDENTITY_X,date:IDENTITY_WIDTH,dateTop:18,dateHeight:13,graphX:78,graph:22,priceX:103,price:43,priceTop:4,priceHeight:14,percentTop:18,percentHeight:13});
export const COMPACT_NAME_SIZE=9.5;
function drawCompactLine(ctx,size,value,scale,font,color,y){
  ctx.font={name:font.name,size:font.size*scale};
  ctx.textAlign='left';ctx.textBaseline='top';ctx.fillStyle=color;
  // Adjust spacing only. Both lines are drawn on the same canvas and share
  // its anchor convention instead of mixing native Text and Canvas baselines.
  // One shared face and baseline. Fit by inter-character advance, never by
  // shrinking the font or by truncating the original display name.
  const glyphs=Array.from(String(value).normalize('NFC'));
  if(!glyphs.length)return {tracking:0,width:0};
  const metrics=glyphs.map(g=>ctx.measureText(g));
  const advances=metrics.map(m=>m.width);
  const inkRight=m=>Number.isFinite(m.actualBoundingBoxRight)?m.actualBoundingBoxRight:m.width;
  const left=Math.max(...metrics.map(m=>m.actualBoundingBoxLeft||0),0);
  const limit=Math.max(0,size.width-.6*scale);
  let offset=0,factor=1;
  for(let i=0;i<metrics.length;i++){
    const right=inkRight(metrics[i]);
    if(offset>0&&right>0)factor=Math.min(factor,(limit-left-right)/offset);
    offset+=advances[i];
  }
  factor=Math.max(0,Math.min(1,factor));
  let x=left,width=0;
  glyphs.forEach((g,i)=>{
    ctx.fillText(g,x,y);
    width=Math.max(width,x+inkRight(metrics[i]));
    x+=advances[i]*factor;
  });
  return {tracking:factor-1,width};
}
const compactNameFont={name:'AvenirNextCondensed-DemiBold',size:COMPACT_NAME_SIZE};
const compactMetaFont={name:'AvenirNext-Medium',size:6.8};
export function drawCompactIdentity(ctx,size,name,meta,scale){
  const center=size.height/2;
  const gap=1.45*scale;
  // The center of the row is the division between the two lines.
  const nameY=center-gap-compactNameFont.size*scale;
  const metaY=center+gap;
  return {center,gap,nameY,metaY,name:drawCompactLine(ctx,size,name,scale,compactNameFont,'#F0F3F7',nameY),
    meta:drawCompactLine(ctx,size,meta,scale,compactMetaFont,'#A7ABB1',metaY)};
}
export function drawCompactName(ctx,size,name,scale){
  return drawCompactLine(ctx,size,name,scale,compactNameFont,'#F0F3F7',0);
}
export function layout(family,width,height){
  if(!Number.isFinite(width)||!Number.isFinite(height)||width<=12||height<=8)throw Error('Dimensão inválida');
  const wide=family!=='small',large=family==='large',contentWidth=wide?304:146;
  const contentTop=large?-32:0,contentBottom=large?169:146;
  const scale=Math.min(1,(width-12)/contentWidth,(height-16)/(contentBottom-contentTop));
  if(scale<=0)throw Error('Área insuficiente');
  const scaleY=(height-16)/(contentBottom-contentTop);
  return {width,height,scale,scaleY,x:(width-contentWidth*scale)/2,y:8-contentTop*scaleY,wide,large,count:wide?8:4,contentWidth};
}
export function place(plan,x,y,width,height,alignment='center'){
  const s=plan.scale;
  return {frame:{width:width*s,height:height*plan.scaleY,alignment},position:{x:plan.x+(x+width/2)*s,y:plan.y+(y+height/2)*plan.scaleY}};
}
export function placeInBlock(plan,x,y,width,height,alignment='center'){
  return place(plan,x,y,width,height,alignment);
}
export function movementColor(row){return row.movement>0?'#A4FC00':row.movement<0?'#F7114E':row.movement===0?'#FFD600':'#96969C';}
// Explicit perimeter: native Scripting does not preserve HTML Canvas ellipse
// arc semantics when composing a filled path (.53 produced a diagonal cutout).
// Use only moveTo/lineTo/closePath, as the existing chart fills do.
export function drawPriceCapsule(ctx,size,color){
  const w=size.width,h=size.height,r=Math.min(w,h)/2,steps=24;
  ctx.beginPath();ctx.moveTo(r,0);ctx.lineTo(w-r,0);
  for(let i=1;i<=steps;i++){
    const angle=-Math.PI/2+Math.PI*i/steps;
    ctx.lineTo(w-r+r*Math.cos(angle),h/2+r*Math.sin(angle));
  }
  ctx.lineTo(r,h);
  for(let i=1;i<=steps;i++){
    const angle=Math.PI/2+Math.PI*i/steps;
    ctx.lineTo(r+r*Math.cos(angle),h/2+r*Math.sin(angle));
  }
  ctx.closePath();ctx.fillStyle=color;ctx.fill();
}
// Fade from the actual curve, not from the top of the chart. Low-valued
// stretches otherwise receive near-zero alpha (most visible on red Brent).
export function curveRelativeStrips(points,height=GEOMETRY.graphHeight){
  if(points.length<2)return [];
  // Eight layers retain the same peak opacity without replaying the full
  // history 52 times across the native Canvas bridge.
  const strips=[],count=8;
  const contour=t=>points.map(p=>({x:p.x,y:p.y+(height-p.y)*t}));
  for(let i=0;i<count;i++){
    const depth=(i+1)/count;
    // Nested translucent areas avoid subpixel seams on shallow curves.
    strips.push({polygon:[...contour(0),...contour(depth).reverse()],alpha:1-Math.pow(1-.36,1/count)});
  }
  return strips;
}
export function curvePlan(api,row,width=GEOMETRY.graph,height=GEOMETRY.graphHeight,fillInset=0){
  const visible=api.displayChart(row.chart),points=api.lineCoordinates(visible,width,height);
  const segments=[];for(const point of points){if(!segments.length||point.breakBefore)segments.push([]);segments.at(-1).push(point);}
  return {width,height,points,months:api.monthLayout(visible,width),strips:segments.flatMap(segment=>curveRelativeStrips(segment,height-fillInset)),coverage:visible?.displayWindow?.basis==='observed-trading-time'?visible.displayWindow:null,status:visible?.window==='trading-24h'&&points.length<2?'unavailable-24h':visible?.displayStatus||'unavailable-24h'};
}
export function monthBand(curve){
  if(!curve.points.length)return {left:0,width:0,labels:[]};
  const left=Math.max(0,Math.min(...curve.points.map(p=>p.x))),right=Math.min(curve.width,Math.max(...curve.points.map(p=>p.x)));
  return {left,width:Math.max(0,right-left),labels:curve.months.labels.filter(m=>m.x<right&&m.x+14>left).map(m=>({...m,x:m.x-left}))};
}
function rgba(hex,a){return `rgba(${parseInt(hex.slice(1,3),16)},${parseInt(hex.slice(3,5),16)},${parseInt(hex.slice(5,7),16)},${a})`;}
// Path commands and explicit RGBA only: no Canvas text, gradients or 8-digit hex.
export function drawCurve(ctx,size,plan,color,quiet=false){
  const height=plan.height??GEOMETRY.graphHeight,sx=size.width/plan.width,sy=size.height/height;
  const path=points=>{ctx.beginPath();points.forEach((p,i)=>i&&!p.breakBefore?ctx.lineTo(p.x*sx,p.y*sy):ctx.moveTo(p.x*sx,p.y*sy));};
  for(const guide of plan.months.lines){ctx.beginPath();ctx.moveTo(guide.x*sx,.5*sy);ctx.lineTo(guide.x*sx,(height-.5)*sy);ctx.strokeStyle='rgba(255,255,255,0.20)';ctx.lineWidth=.45*sx;ctx.stroke();}
  for(const {polygon,alpha} of plan.strips){path(polygon);ctx.closePath();ctx.fillStyle=rgba(color,quiet?alpha*.52:alpha);ctx.fill();}
  if(plan.points.length){path(plan.points);ctx.strokeStyle=color;ctx.lineWidth=(quiet?COMPACT_STROKE:.7)*sx;if(quiet)ctx.lineJoin='round';ctx.stroke();}
}
