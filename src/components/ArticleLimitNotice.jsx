import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

export default function ArticleLimitNotice() {
    const navigate = useNavigate()
  return (
    <section className="">
      <div className="min-h-[200px] p-5 rounded-2xl text-center bg-gradient-to-br from-background via-muted/20 to-background">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-4">
            You have reached your article creation limit.
          </h1>
          <p className="text-zinc-400 mb-6">
            Purchase a premium plan to add articles as much as you want.
          </p>
          <Button onClick={()=>{navigate("/subscription");}}  >
            Upgrade to Premium
          </Button>
        </div>
      </div>
    </section>
  );
}
