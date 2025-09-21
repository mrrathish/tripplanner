'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, User, Send, CornerDownLeft } from 'lucide-react';
import type { ChatMessage, Option, TripPlan } from '@/lib/types';
import { getTripSuggestions } from '@/app/actions';
import { SuggestedPlanCard } from './suggested-plan-card';
import { Skeleton } from './ui/skeleton';

const ChatSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty'),
});

type ChatInput = z.infer<typeof ChatSchema>;

interface ChatPanelProps {
  availableOptions: Option[];
}

export function ChatPanel({ availableOptions }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'system',
      content: "Hello! How can I help you plan your perfect stay at NatureStay? For example, tell me: \"I'm looking for a relaxing afternoon and a nice dinner.\"",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ChatInput>({
    resolver: zodResolver(ChatSchema),
    defaultValues: { message: '' },
  });

  const onSubmit: SubmitHandler<ChatInput> = async (data) => {
    const userInput = data.message;
    form.reset();

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: userInput,
    };

    const loadingMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: 'Thinking...',
      isLoading: true,
    };

    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    setIsLoading(true);

    const result = await getTripSuggestions(userInput, availableOptions);

    let assistantMessage: ChatMessage;

    if (result.success && result.plans) {
      try {
        const plans: TripPlan[] = JSON.parse(result.plans);
        assistantMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: (
            <div className="space-y-4">
              <p>Based on your request, here are a couple of ideas for your stay:</p>
              {plans.map((plan, index) => (
                <SuggestedPlanCard key={index} plan={plan} />
              ))}
            </div>
          ),
        };
      } catch (e) {
        console.error("Failed to parse plans:", e);
        assistantMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: "I'm having trouble formatting my suggestions. Please try asking in a different way.",
        };
      }
    } else {
      assistantMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: result.error || 'An unexpected error occurred.',
      };
    }

    setMessages((prev) => [...prev.slice(0, -1), assistantMessage]);
    setIsLoading(false);
  };

  return (
    <Card className="mt-16 w-full max-w-4xl mx-auto shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Your Personal Trip Planner</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80 w-full pr-4">
          <div className="space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                {msg.role !== 'user' && (
                  <Avatar className="w-8 h-8 border-2 border-primary">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot size={18} />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div className={`max-w-[80%] rounded-xl px-4 py-3 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted'
                }`}>
                  {msg.isLoading ? <Skeleton className="w-24 h-5" /> : msg.content}
                </div>
                {msg.role === 'user' && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>
                      <User size={18} />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex w-full items-center gap-2">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <div className="relative">
                      <Input
                        placeholder="e.g., plan a relaxing day for me"
                        {...field}
                        disabled={isLoading}
                        autoComplete="off"
                      />
                      <CornerDownLeft className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" disabled={isLoading} aria-label="Send message">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </Form>
      </CardFooter>
    </Card>
  );
}
