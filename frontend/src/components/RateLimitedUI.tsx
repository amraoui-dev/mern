import { Zap } from "lucide-react";

const RateLimitedUI = () => {
  return (
    <div className="flex mx-auto gap-5 p-5 rounded border border-base-content/10 w-4xl items-center mt-6 bg-[#000f02]">
      <div className="inline rounded-full p-3 bg-[#013616] text-primary">
        <Zap size={35} />
      </div>

      <div className="gap-1 flex flex-col">
        <h3 className="font-bold mb-1">Rate Limit Reached</h3>
        <div className="text-sm text-base-content">
          You've made too many requests in a short period. Please wait a moment.
        </div>
        <div className="text-xs text-base-content/70">
          Try again in a few seconds for the best experience.
        </div>
      </div>
    </div>
  );
};
export default RateLimitedUI;
