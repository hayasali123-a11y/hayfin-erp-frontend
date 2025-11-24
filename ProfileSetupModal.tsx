import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2, User } from 'lucide-react';

interface ProfileSetupModalProps {
  profileName: string;
  setProfileName: (name: string) => void;
  isSubmitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export default function ProfileSetupModal({
  profileName,
  setProfileName,
  isSubmitting,
  onSubmit,
}: ProfileSetupModalProps) {
  return (
    <Dialog open={true}>
      <DialogContent className="sm:max-w-md" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <div className="mx-auto p-3 rounded-full bg-primary/10 w-fit mb-2">
            <User className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-center text-2xl">Welcome to HAYFIN</DialogTitle>
          <DialogDescription className="text-center">
            Please enter your name to complete your profile setup
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="Enter your full name"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              disabled={isSubmitting}
              autoFocus
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting || !profileName.trim()}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              'Continue'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
