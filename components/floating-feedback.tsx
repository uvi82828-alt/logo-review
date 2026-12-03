'use client';
import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { FeedbackModal } from './feedback-modal';
export function FloatingFeedback() { const [open,setOpen]=useState(false); return <><button onClick={()=>setOpen(true)} className="fixed bottom-4 right-4 z-40 inline-flex min-h-10 items-center gap-2 rounded-full bg-graphite-ink px-4 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-black sm:bottom-6 sm:right-6" aria-label="Open feedback form"><MessageSquare className="h-8 w-8"/><span>Feedback</span></button><FeedbackModal open={open} onClose={()=>setOpen(false)}/></>; }
