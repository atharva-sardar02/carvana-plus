import { Button } from '@/components/ui/button';
import { getQuickActions } from '@/lib/chatbot';

interface QuickActionsProps {
  onSelect: (action: string) => void;
}

export default function QuickActions({ onSelect }: QuickActionsProps) {
  const actions = getQuickActions();

  return (
    <div className="p-4 space-y-3">
      <p className="text-sm text-muted-foreground text-center">
        Try asking me something like:
      </p>
      <div className="flex flex-wrap gap-2">
        {actions.map((action, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            onClick={() => onSelect(action)}
            className="text-xs"
          >
            {action}
          </Button>
        ))}
      </div>
    </div>
  );
}

