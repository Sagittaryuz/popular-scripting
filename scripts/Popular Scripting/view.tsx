import { Button, Canvas, Circle, Image, Rectangle, SVG, Text, ZStack, Script } from 'scripting'
import { pageRows } from './pagination'
import { assets } from './assets'
import { approvedIcons } from './approved-icons'
import { drawBadge } from './badges'
import { GEOMETRY as G, PRICE_CAPSULE as P, layout, place, placeInBlock, movementColor, curvePlan, monthBand, drawCurve, drawPriceCapsule, COMPACT as C, drawCompactIdentity } from './draw'
import { RefreshAssetsOnTap } from './app_intents'
import { assetMarketStatus } from './market-status'
const images:Record<string,UIImage|null|undefined>={}
const NAME_FONT=10.5
const NAME_MIN_SCALE=0.5
const PRICE_FONT=10.5
const PRICE_MIN=6.5
const META_FONT=10.5
const DISPLAY_NAMES:Record<string,string>=Object.freeze({IBOV:'IBOVESPA',DOW_JONES:'DOW JONES','USD/BRL':'DÓLAR',BRENT:'BRENT'})
function displayName(row:any){return DISPLAY_NAMES[row.asset?.code]||String(row.name||'—').replace(/\s+/g,' ').trim().toLocaleUpperCase('pt-BR')}
const SHORT_CODES:Record<string,string>=Object.freeze({SELIC:'SELIC',IPCA:'IPCA',IBOV:'IBOV',DOW_JONES:'DOW',BBAS3:'BBAS3',BBDC4:'BBDC4','BTC/USD':'BTC/USD','USD/BRL':'USD/BRL',SOJA_JATAI_GO:'SOJAGO',CUB_GO:'CUB-GO',DIESEL_S10:'DIESEL',BRENT:'BRENT'})
const COMPACT_UNITS:Record<string,string>=Object.freeze({
  SELIC:'% a.a.',IPCA:'M/M · pp',IBOV:'pontos',DOW_JONES:'pontos',BBAS3:'BRL/ação',BBDC4:'BRL/ação','BTC/USD':'USD/BTC','USD/BRL':'BRL/USD',
  SOJA_JATAI_GO:'R$/sc60',CUB_GO:'R$/m²',DIESEL_S10:'R$/L',BRENT:'USD/bbl'
})
function shortCode(row:any){
  const code=row?.asset?.code
  return SHORT_CODES[code]||String(code||'—')
}
function observationDate(value:any){
  const text=String(value??'—').trim()
  if(!text||text==='—')return '—'
  const date=text.match(/\b\d{2}\/\d{2}(?:\/\d{2,4})?\b/)
  const time=text.match(/\b\d{1,2}:\d{2}\b/)
  if(date)return date[0]+(time?' '+time[0]:'')
  return time?time[0]:text.slice(0,10)
}
export function tradingRangeLabel(coverage:any){
  if(coverage?.basis!=='observed-trading-time'||!Number.isFinite(coverage.startTime)||!Number.isFinite(coverage.endTime)||coverage.startTime<=0||coverage.endTime<=0||coverage.coveredMs<=0)return ''
  const date=(time:number)=>new Date(time).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',timeZone:'America/Sao_Paulo'})
  return (coverage.complete?'≈24h':'Parcial')+' '+date(coverage.startTime)+'–'+date(coverage.endTime)
}
function compactUnit(row:any){
  const code=row?.asset?.code
  return COMPACT_UNITS[code]||String(row?.unit||'—').replace(/\s+/g,' ').slice(0,12)
}
function Label({labelKey,value,plan,x,y,width,height,size,min,bold=false,color='white',right=false,alignment,placeFn=place}:any){
  const positioned=placeFn(plan,x,y,width,height,alignment||(right?'trailing':'leading'))
  return <Text key={labelKey} font={size*plan.scale} fontWeight={bold?'bold':'regular'} foregroundStyle={color}
    lineLimit={1} minScaleFactor={min/size} frame={positioned.frame}
    position={positioned.position}>{value}</Text>
}
function apiImage(row:any){
  const data=row?.asset?.iconData
  if(typeof data!=='string'||data.length<50)return null
  const key='api-icon:'+String(row.asset.code||'')+':'+data.length+':'+data.slice(0,16)
  if(!(key in images))try{images[key]=UIImage.fromBase64String(data)||null}catch{images[key]=null}
  return images[key]||null
}
function apiSVG(row:any){
  const value=row?.asset?.iconSVGCode
  if(typeof value!=='string')return null
  const code=value.trim()
  // The engine validates the API host, MIME and SVG contents before this
  // reaches the view. Keep a renderer-side guard so cached/fixture rows cannot
  // turn arbitrary markup into a native image.
  if(code.length<20||code.length>200000||!/^<svg(?:\s|>)[\s\S]*<\/svg>\s*$/i.test(code))return null
  if(/<!DOCTYPE|<!ENTITY|<script\b|<foreignObject\b|\son[a-z]+\s*=|\b(?:href|xlink:href|src)\s*=\s*["']\s*(?:https?:|\/\/|data:|javascript:)|\burl\(\s*(?:https?:|\/\/|data:)/i.test(code))return null
  return code
}
const FALLBACK_BADGE_CODES=Object.freeze(['BBAS3','BBDC4','IBOV','DOW_JONES','BTC/USD','SOJA_JATAI_GO','CUB_GO','IPCA','DIESEL_S10','USD/BRL','BRENT'])
function fallbackIcon(row:any,plan:any,rowPlan:any,positioned=true,geometry=G){
  const code=row?.asset?.code,placement=positioned?place(rowPlan,geometry.iconLeft,geometry.iconTop,geometry.icon,geometry.icon):{frame:{width:geometry.icon*plan.scale,height:geometry.icon*plan.scale}}
  if(approvedIcons[code]&&images[code])return <Image key="asset-image" image={images[code]} resizable aspectRatio={{value:1,contentMode:"fit"}} renderingMode="original" {...placement}/>
  if(FALLBACK_BADGE_CODES.includes(code))return <Canvas key="asset-icon" opaque={false} {...placement} draw={(ctx,size)=>{ctx.scale(size.width/26,size.height/26);drawBadge(ctx,code)}}/>
  if(images[code])return <Image key="asset-image" image={images[code]} resizable aspectRatio={{value:1,contentMode:"fit"}} renderingMode="original" {...placement}/>
  return <Image key="asset-fallback" systemName="chart.line.uptrend.xyaxis" font={10*plan.scale} foregroundStyle="#D1D1D6" background={{style:'#34343A',shape:{type:'circle'}}} {...placement}/>
}
export function PopularView({model,width,height}:{model:any;width:number;height:number}){
  for(const [key,value] of Object.entries({...assets,...approvedIcons}))if(!images[key]){const image=UIImage.fromBase64String(value as string);if(image)images[key]=image}
  const plan=layout(model.family,width,height),small=model.family==='small',cells=small?C:G
  // Use the model's presentation order. Legacy page state and the old
  // small-widget selection must not replace its first four/eight.
  const page=pageRows(model.rows,model.family,null,0),visibleRows=page.rows
  const label=(key:string,value:string,x:number,y:number,w:number,h:number,size:number,min:number,bold=false,color='white',right=false)=><Label labelKey={key} value={value} plan={plan} x={x} y={y} width={w} height={h} size={size} min={min} bold={bold} color={color} right={right}/>
  const renderNow=Date.now(),statusFor=(row:any)=>assetMarketStatus(row,renderNow)
  return <ZStack alignment="topLeading" frame={{width,height}} clipped widgetBackground="#1E1E1E"
    widgetURL={Script.createRunURLScheme("Meu Painel", { section: "market" })}
    accessibilityLabel={visibleRows.map((r:any)=>{const status=statusFor(r);return `${r.name}, ${r.price}, ${r.percent}, ${r.unit}, ${r.time}. ${status.accessibility}`}).join('. ')}>
    {images.background?<Image image={images.background} resizable renderingMode="original" frame={{width,height}}/>:null}
    {plan.large?label('title','Popular · '+model.status.label,0,-32,304,18,11,8,true):null}
    {visibleRows.map((row:any,i:number)=>{
      const column=Math.floor(i/4),rowIndex=i%4,x=column*(G.column+G.columnGap),y=rowIndex*(G.row+G.gap),color=movementColor(row),curve=curvePlan(model.api,row,cells.graph,cells.graphHeight,(cells.graphHeight-cells.icon)/2),status=statusFor(row)
      const band=monthBand(curve),remoteSvg=approvedIcons[row.asset?.code]?null:apiSVG(row),remoteIcon=approvedIcons[row.asset?.code]||remoteSvg?null:apiImage(row)
      const date=observationDate(row.time),unit=compactUnit(row).toLocaleUpperCase('pt-BR').replace('BRL/USD', 'R$/US$');
      const meta=small?`${unit==='PONTOS'?'PTS':unit} · ${date.split(' ')[0]}`:`${shortCode(row)} | ${date}`
      const tradingLabel=tradingRangeLabel(curve.coverage)
      const chartUnavailableLabel=curve.status==='unavailable-24h'?'24h indisponível':'7d indisponível'
      const chartAccessibility=tradingLabel?' Gráfico '+tradingLabel+' de intervalos cotados; lacunas preservadas':curve.status==='unavailable-24h'?' Gráfico de 24 horas indisponível':curve.status==='unavailable-7d'?' Gráfico de 7 dias indisponível':''
      // Keep row spacing responsive, but render each badge/content block
      // isotropically. scaleY stretches row spacing, never circles or text blocks.
      const rowPlan={...plan,x:0,y:G.blockCenter*(plan.scaleY-plan.scale),scaleY:plan.scale},hitHeight=rowIndex<3?G.row+G.gap:G.row,rowFrame={width:G.column*plan.scale,height:hitHeight*plan.scaleY},rowPosition={x:plan.x+(x+G.column/2)*plan.scale,y:plan.y+(y+hitHeight/2)*plan.scaleY}
      const cellLabel=(key:string,value:string,cx:number,cy:number,w:number,h:number,size:number,min:number,bold=false,cellColor='white',right=false,alignment?:string)=><Label labelKey={key} value={value} plan={rowPlan} x={cx} y={cy} width={w} height={h} size={size} min={min} bold={bold} color={cellColor} right={right} alignment={alignment} placeFn={placeInBlock}/>
      return <Button key={row.asset.code} intent={RefreshAssetsOnTap(undefined)} buttonStyle="plain"
        accessibilityLabel={`Atualizar indicadores. ${row.name}. ${shortCode(row)}. ${row.price}. ${row.percent}. ${row.unit}. ${row.time}. ${status.accessibility}.${row.recovered?' Última janela de 24 horas confiável preservada; cotação mais recente sem base suficiente.':''}${chartAccessibility}`}
        frame={rowFrame} position={rowPosition}>
        <ZStack alignment="topLeading" frame={rowFrame}>
        {fallbackIcon(row,plan,rowPlan,true,cells)}
        {remoteSvg?<ZStack key="asset-remote-svg-mask" alignment="topLeading" {...place(rowPlan,cells.iconLeft,cells.iconTop,cells.icon,cells.icon)} mask={<Circle fill="white" frame={{width:cells.icon*plan.scale,height:cells.icon*plan.scale}}/>}>
          <SVG key="asset-inline-svg" code={remoteSvg} resizable aspectRatio={{value:1,contentMode:"fit"}} renderingMode="original" frame={{width:cells.icon*plan.scale,height:cells.icon*plan.scale}}/>
        </ZStack> :remoteIcon?<ZStack key="asset-remote-mask" alignment="topLeading" {...place(rowPlan,cells.iconLeft,cells.iconTop,cells.icon,cells.icon)} mask={<Circle fill="white" frame={{width:cells.icon*plan.scale,height:cells.icon*plan.scale}}/>}>
          <Image key="asset-remote" image={remoteIcon} resizable aspectRatio={{value:1,contentMode:"fit"}} renderingMode="original" frame={{width:cells.icon*plan.scale,height:cells.icon*plan.scale}}/>
        </ZStack> :null}
        {small?<Canvas key="name-text" opaque={false} accessibilityLabel={displayName(row)} {...placeInBlock(rowPlan,C.nameX,0,C.name,G.row)} draw={(ctx,size)=>drawCompactIdentity(ctx,size,displayName(row),meta,plan.scale)}/>:<Text key="name-text" font={NAME_FONT*plan.scale} fontWeight="bold" foregroundStyle="white"
          lineLimit={1} minScaleFactor={NAME_MIN_SCALE} {...place(rowPlan,G.nameX,G.nameTop,G.name,G.nameHeight,'leading')}>{displayName(row)}</Text>}
        {small?null:cellLabel('asset-meta',meta,G.dateX,G.dateTop,G.date,G.dateHeight,META_FONT,3.4,false,'#96969C',false,'bottomLeading')}
        <Canvas key="asset-chart" opaque={false} {...placeInBlock(rowPlan,cells.graphX,cells.graphTop,cells.graph,cells.graphHeight)} draw={(ctx,size)=>drawCurve(ctx,size,curve,color,small)}/>
        {!curve.points.length?cellLabel('missing',chartUnavailableLabel,cells.graphX,cells.graphTop,cells.graph,cells.graphHeight,4.2,3.2,false,'#96969C'):null}
        {band.width>0&&band.labels.length>0?<ZStack key="month-band" alignment="topLeading" {...placeInBlock(rowPlan,cells.graphX+band.left,G.monthTop,band.width,5)}>
          <ZStack alignment="topLeading" frame={{width:band.width*plan.scale,height:5*plan.scale}} clipped
            mask={<Rectangle fill="white" frame={{width:band.width*plan.scale,height:5*plan.scale}}/>}>
            {band.labels.map((month:any,j:number)=><Text key={'month-'+j} font={5*plan.scale} foregroundStyle={color}
              lineLimit={1} minScaleFactor={.8} frame={{width:14*plan.scale,height:5*plan.scale,alignment:'leading'}}
              position={{x:(month.x+7)*plan.scale,y:2.5*plan.scale}}>{month.text}</Text>)}
          </ZStack>
        </ZStack>:null}
        {small?null:<Canvas key="price-capsule" opaque={false} {...placeInBlock(rowPlan,G.priceX,P.top,P.width,P.height)} draw={(ctx,size)=>drawPriceCapsule(ctx,size,color)}/>}
        {small?cellLabel('price',row.price,C.priceX,C.priceTop,C.price,C.priceHeight,11.5,7,true,'#F0F3F7',true):cellLabel('price',row.price,G.priceX+P.inset,P.top,P.width-2*P.inset,P.height,PRICE_FONT,PRICE_MIN,true,'#000000',false,'center')}
        {small?cellLabel('percent',row.percent,C.priceX,C.percentTop,C.price,C.percentHeight,8,5,true,color,true):cellLabel('percent',row.percent,G.percentX,G.line2Top,G.percent,G.middle,META_FONT,3.4,false,color,true,'bottomTrailing')}
        {rowIndex<3?<Rectangle key="divider" fill={small?"rgba(255,255,255,0.095)":"rgba(255,255,255,0.13)"} {...place({...plan,x:0,y:0},0,G.row,G.column,G.gap)}/>:null}
        </ZStack>
      </Button>
    })}
    {plan.large?label('foot','D/D diário · S/S semanal · M/M mensal · pp: taxa',0,155,304,14,8,6,false,'#96969C'):null}
  </ZStack>
}
