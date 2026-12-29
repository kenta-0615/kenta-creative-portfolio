import { getDb } from "@/db";
import { analyticsEvents } from "@/db/schema";
import { isAnalyticsEventName } from "@/lib/analytics";

export async function POST(request:Request){
  try {
    const origin=request.headers.get("origin");
    if(origin && new URL(origin).host!==new URL(request.url).host) return Response.json({error:"invalid origin"},{status:403});
    const body=await request.json() as {event?:unknown;path?:unknown};
    if(!isAnalyticsEventName(body.event)||typeof body.path!=="string") return Response.json({error:"invalid event"},{status:400});
    await getDb().insert(analyticsEvents).values({event:body.event,path:body.path.slice(0,300)});
    return Response.json({ok:true},{status:201});
  } catch { return Response.json({error:"unavailable"},{status:500}); }
}
