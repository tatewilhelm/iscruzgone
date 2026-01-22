import StatusDisplay from "@/components/StatusDisplay";
import statusData from "@/data/status.json";
import { TedStatus } from "@/types/status";

const Index = () => {
  const status: TedStatus = statusData;

  return <StatusDisplay status={status} />;
};

export default Index;
