'use client';

import { ThumbsDown, ThumbsUp, Clock, Zap } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { TripPlan } from '@/lib/types';

interface SuggestedPlanCardProps {
  plan: TripPlan;
}

export function SuggestedPlanCard({ plan }: SuggestedPlanCardProps) {
  const { toast } = useToast();

  const handleFeedback = () => {
    toast({
      title: 'Feedback Received',
      description: 'Thank you for helping us improve!',
    });
  };

  return (
    <Card className="bg-background/50">
      <CardHeader>
        <CardTitle className="font-headline text-lg">{plan.planName}</CardTitle>
        <CardDescription>{plan.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible defaultValue="item-0">
          {plan.activities.map((activity, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="font-semibold text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{activity.time}: {activity.activity}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-6 text-muted-foreground">
                {activity.details || 'No additional details.'}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={handleFeedback} aria-label="Good suggestion">
          <ThumbsUp className="w-4 h-4 mr-2" />
          Good
        </Button>
        <Button variant="ghost" size="sm" onClick={handleFeedback} aria-label="Bad suggestion">
          <ThumbsDown className="w-4 h-4 mr-2" />
          Bad
        </Button>
      </CardFooter>
    </Card>
  );
}
