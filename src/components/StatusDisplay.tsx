import { TedStatus } from "@/types/status";
import { ExternalLink } from "lucide-react";

interface StatusDisplayProps {
  status: TedStatus;
}

const calculateDaysSince = (dateString?: string): number | null => {
  if (!dateString) return null;
  const startDate = new Date(dateString);
  const today = new Date();
  const diffTime = today.getTime() - startDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays >= 0 ? diffDays : null;
};

const StatusDisplay = ({ status }: StatusDisplayProps) => {
  const daysSince = !status.isInTexas ? calculateDaysSince(status.vacationStartDate) : null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8">
          Is Ted Cruz Gone?
        </h1>
        
        <div className="mb-8">
          {status.isInTexas ? (
            <div className="status-badge-yes">
              <span className="pulse-dot bg-white" />
              NO
            </div>
          ) : (
            <div className="status-badge-no">
              <span className="pulse-dot bg-white" />
              YES
            </div>
          )}
        </div>

        {!status.isInTexas && (
          <>
            {/* Image slot for the beach photo */}
            <div className="mb-8">
              <div className="w-64 h-64 md:w-80 md:h-80 mx-auto bg-muted rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center overflow-hidden">
                {/* Replace this placeholder with an actual image */}
                <img src="/cruz-beach.png" alt="Ted Cruz on vacation" className="w-full h-full object-cover" />
                {/* <span className="text-muted-foreground text-sm text-center px-4">
                  Add beach photo here<br />
                  <code className="text-xs">public/cruz-beach.jpg</code>
                </span> */}
              </div>
            </div>

            {status.location && (
              <p className="text-2xl md:text-3xl text-muted-foreground mb-4">
                Current location: <span className="font-semibold text-foreground">{status.location}</span>
              </p>
            )}

            {daysSince !== null && (
              <div className="mb-8">
                <p className="text-lg text-muted-foreground">Days since leaving Texas:</p>
                <p className="text-5xl md:text-6xl font-bold text-status-no">{daysSince}</p>
              </div>
            )}
          </>
        )}

        {status.sourceUrl && (
          <div className="mb-8">
            <a
              href={status.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              {status.sourceTitle || "View Source"}
            </a>
          </div>
        )}

        <div className="text-sm text-muted-foreground space-y-1">
          <p>Last updated: {status.lastUpdated}</p>
          <p>Updated by: {status.updatedBy}</p>
        </div>
      </div>

      <footer className="absolute bottom-8 text-center text-xs text-muted-foreground">
        <p>
          Data sourced from community updates.{" "}
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:text-foreground transition-colors"
          >
            Contribute on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
};

export default StatusDisplay;
