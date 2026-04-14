import {ZuploContext, ZuploRequest} from "@zuplo/runtime";


export default async function policy(
  request: ZuploRequest,
  context: ZuploContext,
  options: never,
  policyName: string
) {
  
  request.headers.set("partnerId", request.user.data.partnerId);

  return request;
}
