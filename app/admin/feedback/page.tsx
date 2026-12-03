import { redirect } from 'next/navigation';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createRuntimeAuth } from '@/lib/auth-runtime';
import { isFeedbackAdmin } from '@/lib/feedback';
import { FeedbackAdminClient } from '@/components/feedback-admin-client';
export const dynamic='force-dynamic';
export default async function AdminFeedbackPage(){let session: unknown=null;try{session=await createRuntimeAuth().auth()}catch{}const{env}=getCloudflareContext();if(!isFeedbackAdmin(session as unknown as { user?: { email?: string | null } } | null,env as unknown as Record<string,unknown>))redirect('/login?callbackUrl=/admin/feedback');return <FeedbackAdminClient/>}
