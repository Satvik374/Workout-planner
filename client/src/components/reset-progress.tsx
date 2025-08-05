import { Button } from "@/components/ui/button";

export default function ResetProgress() {
  const handleReset = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <Button
      variant="destructive"
      className="fixed top-4 right-4 z-50 opacity-50 hover:opacity-100 transition-opacity"
      onClick={handleReset}
    >
      Reset Progress
    </Button>
  );
}